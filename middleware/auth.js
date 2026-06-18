// Mock auth middleware for standalone project
export const protect = (req, res, next) => {
  // Simulate an authenticated user
  req.user = { id: 1, role: 'admin' };
  next();
};
