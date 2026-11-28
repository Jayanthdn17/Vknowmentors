
const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { credential } = req.body || {};

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential is required"
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
      return res.status(401).json({
        success: false,
        message: "Google account could not be verified"
      });
    }

    const email = payload.email.toLowerCase();

    const allowedAdmins = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map(item => item.trim().toLowerCase())
      .filter(Boolean);

    if (!allowedAdmins.includes(email)) {
      return res.status(403).json({
        success: false,
        message: "You are not an authorized administrator"
      });
    }

    const token = jwt.sign(
      {
        email,
        role: "admin"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.setHeader("Set-Cookie", [
      `vknow_admin_token=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`
    ]);

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      admin: {
        email,
        name: payload.name || "Administrator"
      }
    });

  } catch (error) {
    console.error("Google authentication error:", error);

    return res.status(401).json({
      success: false,
      message: "Google authentication failed"
    });
  }
};
