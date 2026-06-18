// Mock validate middleware for standalone project
export const validate = (schema) => {
  return (req, res, next) => {
    // In a real app this would use Joi/Zod to validate req.body or req.query
    // For standalone, just pass through
    next();
  };
};
