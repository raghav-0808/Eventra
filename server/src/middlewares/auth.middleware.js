import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAccessToken } from '../utils/jwt.js';

const toPublicUser = (user) => {
  if (!user) return null;
  if (typeof user.toSafeObject === 'function') {
    return user.toSafeObject();
  }
  const copy = { ...user };
  delete copy.password;
  delete copy.__v;
  if (copy._id && !copy.id) {
    copy.id = String(copy._id);
  }
  return copy;
};

export const authenticate = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication required. Provide a valid Bearer token.');
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    throw new ApiError(401, 'Authentication token is missing.');
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error?.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Authentication token has expired.');
    }
    throw new ApiError(401, 'Invalid authentication token.');
  }

  if (!payload?.sub) {
    throw new ApiError(401, 'Invalid authentication token payload.');
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    throw new ApiError(401, 'User account associated with this token no longer exists.');
  }

  req.user = toPublicUser(user);
  req.auth = { userId: String(user._id ?? user.id), role: req.user.role };
  next();
});

export const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required.'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ApiError(403, 'You do not have permission to access this resource.')
      );
    }

    return next();
  };
};
