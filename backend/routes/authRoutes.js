const { protect } = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
// Protected Profile Route
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Profile accessed successfully!",
    user: req.user,
  });
});