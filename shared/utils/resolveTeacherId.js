export const resolveTeacherId = (req) => {
  return req.user?.id || 1;
};
