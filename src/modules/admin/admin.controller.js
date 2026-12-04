
const adminService = require("../../services/admin.service");

const login = async (req, res, next) => {
  try {
    const result = await adminService.loginAdmin(req.body);

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: result,
    });
  } catch (error) {
    if (
      error.message === "Invalid email or password" ||
      error.message === "Admin account is disabled"
    ) {
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

const profile = async (req, res, next) => {
  try {
    const admin = await adminService.getAdminProfile(
      req.admin.id
    );

    return res.status(200).json({
      success: true,
      message: "Admin profile fetched successfully",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Logout successful. Remove the token from client storage.",
  });
};

module.exports = {
  login,
  profile,
  logout,
};
