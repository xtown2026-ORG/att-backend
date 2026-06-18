// Mock role middleware for standalone project
export const allowRoles = (...roles) => {
  return (req, res, next) => {
    // We already mocked req.user in auth.js. Just allow for now.
    next();
  };
};
