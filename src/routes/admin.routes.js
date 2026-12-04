
const express = require("express");

const adminController = require("../modules/admin/admin.controller");
const validate = require("../middlewares/validate.middleware");
const { authenticateAdmin } = require("../middlewares/auth.middleware");
const { loginSchema } = require("../validators/admin.validation");

const router = express.Router();

router.post(
  "/login",
  validate(loginSchema),
  adminController.login
);

router.get(
  "/profile",
  authenticateAdmin,
  adminController.profile
);

router.post(
  "/logout",
  authenticateAdmin,
  adminController.logout
);

module.exports = router;
