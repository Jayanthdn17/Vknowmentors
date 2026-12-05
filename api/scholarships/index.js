
const connectDB = require("../../lib/db");
const Scholarship = require("../../models/Scholarship");
const requireAdmin = require("../../lib/auth");

module.exports = async (req, res) => {
  // Allow only GET and POST
  if (!["GET", "POST"].includes(req.method)) {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  // Verify administrator
  const admin = requireAdmin(req, res);

  if (!admin) {
    return;
  }

  try {
    await connectDB();

    // GET: Fetch all scholarships
    if (req.method === "GET") {
      const scholarships = await Scholarship.find()
        .sort({ createdAt: -1 })
        .lean();

      return res.status(200).json({
        success: true,
        count: scholarships.length,
        scholarships
      });
    }

    // POST: Create a new scholarship
    const {
  title,
  provider,
  description,
  categories,
  maxIncome,
  minMarks,
  special,
  amount,
  deadline,
  applicationUrl,
  academicYear,
  courseLevel,
  eligibleCourses,
  gender,
  disabilityRequired,
  eligibilityDetails,
  officialSource,
  verifiedAt,
  documents,    
  status
} = req.body || {};

        if (
      typeof title !== "string" || !title.trim() ||
      typeof provider !== "string" || !provider.trim() ||
      typeof description !== "string" || !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, provider and description are required."
      });
    }

        const allowedCategories = [
      "GM", "OBC", "SC", "ST", "Minority"
    ];

    if (
      !Array.isArray(categories) ||
      categories.length === 0 ||
      categories.some(category => !allowedCategories.includes(category)) ||
      new Set(categories).size !== categories.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Select valid scholarship categories."
      });
    }

    const allowedCourseLevels = [
      "Diploma", "UG", "PG"
    ];

    if (
      !Array.isArray(courseLevel) ||
      courseLevel.length === 0 ||
      courseLevel.some(level => !allowedCourseLevels.includes(level)) ||
      new Set(courseLevel).size !== courseLevel.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Select at least one valid course level."
      });
    }

        if (
      !Number.isFinite(maxIncome) ||
      maxIncome < 0 ||
      !Number.isFinite(minMarks) ||
      minMarks < 0 ||
      minMarks > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid family income and minimum marks."
      });
    }

        if (!["all", "female", "minority"].includes(special || "all")) {
      return res.status(400).json({
        success: false,
        message: "Invalid special eligibility option."
      });
    }

    if (!["all", "female", "male"].includes(gender || "all")) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender eligibility option."
      });
    }

        // Validate Academic Year
    if (
      academicYear !== undefined &&
      (
        typeof academicYear !== "string" ||
        !/^\d{4}-\d{2}$/.test(academicYear)
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid academic year, such as 2026-27."
      });
    }

    // Validate Eligible Courses
    if (
      eligibleCourses !== undefined &&
      (
        !Array.isArray(eligibleCourses) ||
        eligibleCourses.some(
          course => typeof course !== "string" || !course.trim()
        )
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid eligible course names."
      });
    }

    // Validate Disability Requirement
    if (
      disabilityRequired !== undefined &&
      typeof disabilityRequired !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid disability eligibility value."
      });
    }

        // Validate Scholarship URLs
    for (const [field, value] of [
      ["Application URL", applicationUrl],
      ["Official Source URL", officialSource]
    ]) {
      if (value !== undefined && value !== null && value !== "") {
        if (typeof value !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a valid URL.`
          });
        }

        try {
          const parsedUrl = new URL(value);

          if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid protocol");
          }
        } catch {
          return res.status(400).json({
            success: false,
            message: `${field} must start with http:// or https://.`
          });
        }
      }
    }

        // Validate Scholarship Dates
    for (const [field, value] of [
      ["Application Deadline", deadline],
      ["Last Verified Date", verifiedAt]
    ]) {
      if (value !== undefined && value !== null && value !== "") {
        if (
          typeof value !== "string" ||
          Number.isNaN(new Date(value).getTime())
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} must be a valid date.`
          });
        }
      }
    }

    // Validate Additional Eligibility Details
    if (
      eligibilityDetails !== undefined &&
      typeof eligibilityDetails !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Eligibility details must be text."
      });
    }

        // Validate Publication Status
    if (
      status !== undefined &&
      !["draft", "published"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid publication status."
      });
    }

    const scholarship = await Scholarship.create({
      title: title.trim(),
      provider: provider.trim(),
      description: description.trim(),
      categories: Array.isArray(categories) ? categories : [],
      maxIncome: maxIncome ?? 0,
      minMarks: minMarks ?? 0,
      special: special || "all",
      amount: amount || "Not specified",
      deadline: deadline || null,
      applicationUrl: applicationUrl || "",

academicYear: academicYear || "2026-27",
courseLevel: Array.isArray(courseLevel) ? courseLevel : ["UG"],
eligibleCourses: Array.isArray(eligibleCourses) ? eligibleCourses : [],
gender: gender || "all",
disabilityRequired: disabilityRequired === true,
eligibilityDetails: eligibilityDetails || "",
officialSource: officialSource || "",
verifiedAt: verifiedAt || null,
documents: Array.isArray(documents)
  ? documents.filter(doc => typeof doc === "string" && doc.trim()).map(doc => doc.trim())
  : [],      

status: status === "published" ? "published" : "draft"
    });

    return res.status(201).json({
      success: true,
      message: "Scholarship created successfully!",
      scholarship
    });

  } catch (error) {
    console.error("Scholarship API error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process scholarship request."
    });
  }
};
