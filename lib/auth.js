
const jwt = require("jsonwebtoken");

function requireAdmin(req, res) {
  try {
    const cookies = req.headers.cookie || "";

    const tokenMatch = cookies.match(
      /(?:^|;\s*)vknow_admin_token=([^;]+)/
    );

    if (!tokenMatch) {
      res.status(401).json({
        success: false,
        message: "Admin login required"
      });
      return null;
    }

    const token = decodeURIComponent(tokenMatch[1]);

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const allowedAdmins = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map(email => email.trim().toLowerCase())
      .filter(Boolean);

    if (
      decoded.role !== "admin" ||
      !decoded.email ||
      !allowedAdmins.includes(decoded.email.toLowerCase())
    ) {
      res.status(403).json({
        success: false,
        message: "Admin access denied"
      });
      return null;
    }

    return {
      email: decoded.email,
      role: decoded.role
    };

  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired admin session"
    });
    return null;
  }
}

module.exports = requireAdmin;
