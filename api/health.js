
module.exports = (req, res) => {
  res.status(200).json({
    success: true,
    message: "VKnow Scholarships Hub API is running!",
    timestamp: new Date().toISOString()
  });
};
