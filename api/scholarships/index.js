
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
  status
} = req.body || {};

    if (
      !title?.trim() ||
      !provider?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, provider and description are required."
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
