
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const rolemiddleware = require("../middleware/rolemiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
  "/profile",
  authmiddleware,
  rolemiddleware("farmer"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Farmer profile accessed successfully",
      user: req.user
    });
  }
);

module.exports = router;
