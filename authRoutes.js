const express = require("express");
const router = express.Router();
const {register,login,registeradmin,loginadmin} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.post("/registeradmin", registeradmin);
router.post("/loginadmin", loginadmin);

module.exports = router;