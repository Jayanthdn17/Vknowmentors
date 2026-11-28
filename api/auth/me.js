
const requireAdmin = require("../../lib/auth");

module.exports = (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const admin = requireAdmin(req, res);

  if (!admin) {
    return;
  }

  return res.status(200).json({
    success: true,
    loggedIn: true,
    admin: {
      email: admin.email,
      role: admin.role
    }
  });
};
