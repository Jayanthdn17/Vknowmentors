
const connectDB = require("../../lib/db");
const Scholarship = require("../../models/Scholarship");

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    await connectDB();

    const scholarships = await Scholarship.find({
      status: "published"
    })
      .select(
        "title provider description categories maxIncome minMarks special amount deadline applicationUrl academicYear courseLevel eligibleCourses gender disabilityRequired eligibilityDetails officialSource verifiedAt documents"
      )
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships
    });

  } catch (error) {
    console.error("Public scholarships API error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load scholarships."
    });
  }
};
