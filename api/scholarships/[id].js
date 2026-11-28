
const mongoose = require("mongoose");
const connectDB = require("../../lib/db");
const Scholarship = require("../../models/Scholarship");
const requireAdmin = require("../../lib/auth");

const allowedCategories = ["GM", "OBC", "SC", "ST", "Minority"];
const allowedSpecial = ["all", "female", "minority"];
const allowedStatus = ["draft", "published"];

module.exports = async (req, res) => {
  // Only allow PUT, PATCH and DELETE
  if (!["PUT", "PATCH", "DELETE"].includes(req.method)) {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  // Verify administrator
  const admin = requireAdmin(req, res);

  if (!admin) return;

  try {
    const id = req.query.id;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid scholarship ID."
      });
    }

    await connectDB();

    const scholarship = await Scholarship.findById(id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found."
      });
    }

    // DELETE: Remove scholarship
    if (req.method === "DELETE") {
      await Scholarship.findByIdAndDelete(id);

      return res.status(200).json({
        success: true,
        message: "Scholarship deleted successfully."
      });
    }

    // PUT/PATCH: Update scholarship
    const body = req.body || {};

    const allowedFields = [
      "title",
      "provider",
      "description",
      "categories",
      "maxIncome",
      "minMarks",
      "special",
      "amount",
      "deadline",
      "applicationUrl",
      "status"
    ];

    const submittedFields = Object.keys(body);

    if (submittedFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No update information provided."
      });
    }

    const invalidField = submittedFields.find(
      field => !allowedFields.includes(field)
    );

    if (invalidField) {
      return res.status(400).json({
        success: false,
        message: "Invalid field: " + invalidField
      });
    }

    if ("title" in body) {
      if (typeof body.title !== "string" || !body.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "A valid title is required."
        });
      }
      scholarship.title = body.title.trim();
    }

    if ("provider" in body) {
      if (typeof body.provider !== "string" || !body.provider.trim()) {
        return res.status(400).json({
          success: false,
          message: "A valid provider is required."
        });
      }
      scholarship.provider = body.provider.trim();
    }

    if ("description" in body) {
      if (
        typeof body.description !== "string" ||
        !body.description.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "A valid description is required."
        });
      }
      scholarship.description = body.description.trim();
    }

    if ("categories" in body) {
      if (
        !Array.isArray(body.categories) ||
        body.categories.length === 0 ||
        !body.categories.every(category =>
          allowedCategories.includes(category)
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid scholarship categories."
        });
      }
      scholarship.categories = body.categories;
    }

    if ("maxIncome" in body) {
      const value = Number(body.maxIncome);

      if (!Number.isFinite(value) || value < 0) {
        return res.status(400).json({
          success: false,
          message: "Maximum income must be a valid non-negative number."
        });
      }
      scholarship.maxIncome = value;
    }

    if ("minMarks" in body) {
      const value = Number(body.minMarks);

      if (!Number.isFinite(value) || value < 0 || value > 100) {
        return res.status(400).json({
          success: false,
          message: "Minimum marks must be between 0 and 100."
        });
      }
      scholarship.minMarks = value;
    }

    if ("special" in body) {
      if (!allowedSpecial.includes(body.special)) {
        return res.status(400).json({
          success: false,
          message: "Invalid special eligibility value."
        });
      }
      scholarship.special = body.special;
    }

    if ("amount" in body) {
      if (typeof body.amount !== "string") {
        return res.status(400).json({
          success: false,
          message: "Amount must be text."
        });
      }
      scholarship.amount = body.amount.trim() || "Not specified";
    }

    if ("deadline" in body) {
      if (body.deadline === null || body.deadline === "") {
        scholarship.deadline = null;
      } else {
        const date = new Date(body.deadline);

        if (Number.isNaN(date.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Invalid application deadline."
          });
        }
        scholarship.deadline = date;
      }
    }

    if ("applicationUrl" in body) {
      if (typeof body.applicationUrl !== "string") {
        return res.status(400).json({
          success: false,
          message: "Application URL must be text."
        });
      }

      const url = body.applicationUrl.trim();

      if (url) {
        try {
          const parsedUrl = new URL(url);

          if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid protocol");
          }
        } catch {
          return res.status(400).json({
            success: false,
            message: "Please enter a valid HTTP or HTTPS application URL."
          });
        }
      }

      scholarship.applicationUrl = url;
    }

    if ("status" in body) {
      if (!allowedStatus.includes(body.status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be draft or published."
        });
      }
      scholarship.status = body.status;
    }

    await scholarship.save();

    return res.status(200).json({
      success: true,
      message: "Scholarship updated successfully!",
      scholarship
    });

  } catch (error) {
    console.error("Scholarship update API error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update scholarship."
    });
  }
};
