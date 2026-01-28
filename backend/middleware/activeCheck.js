module.exports = (req, res, next) => {
  if (!req.user.active) {
    return res.status(403).json({
      message: "Account deactivated"
    });
  }
  next();
};
