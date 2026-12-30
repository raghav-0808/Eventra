import { ApiError } from '../utils/ApiError.js';

export const validateBody = (schema) => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body ?? {});

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || 'body',
        message: issue.message,
      }));
      return next(new ApiError(400, 'Validation failed', details));
    }

    req.validatedBody = result.data;
    return next();
  };
};
