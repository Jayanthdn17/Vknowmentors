
const connectDB = require("../lib/db");

module.exports = async (req, res) => {
  try {
    await connectDB();

    return res.status(200).json({
      success: true,
      message: "MongoDB connected successfully!"
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    return res.status(500).json({
      success: false,
      message: "Database connection failed. Check Vercel logs."
    });
  }
};
