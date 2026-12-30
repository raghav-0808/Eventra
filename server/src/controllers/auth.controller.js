import {
  PUBLIC_REGISTRATION_ROLES,
  RESTRICTED_REGISTRATION_ROLES,
  USER_ROLES,
} from '../constants/index.js';
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signAccessToken } from '../utils/jwt.js';

const toPublicUser = (user) => {
  if (typeof user.toSafeObject === 'function') {
    return user.toSafeObject();
  }
  const safe = { ...user };
  delete safe.password;
  delete safe.__v;
  if (safe._id && !safe.id) {
    safe.id = String(safe._id);
  }
  return safe;
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, profileImage, role } = req.validatedBody;

  const requestedRole = role ?? USER_ROLES.ATTENDEE;

  if (
    RESTRICTED_REGISTRATION_ROLES.includes(requestedRole) ||
    !PUBLIC_REGISTRATION_ROLES.includes(requestedRole)
  ) {
    throw new ApiError(
      403,
      `Self-registration as "${requestedRole}" is not allowed. Allowed roles: ${PUBLIC_REGISTRATION_ROLES.join(', ')}.`
    );
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  // Explicitly whitelist persisted fields — never trust arbitrary client keys.
  const user = await User.create({
    name,
    email,
    password,
    phone: phone ?? '',
    profileImage: profileImage ?? '',
    role: requestedRole,
    isVerified: false,
  });

  const token = signAccessToken(user);

  res.status(201).json(
    new ApiResponse(201, 'User registered successfully', {
      user: toPublicUser(user),
      token,
    })
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validatedBody;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signAccessToken(user);

  res.status(200).json(
    new ApiResponse(200, 'Login successful', {
      user: toPublicUser(user),
      token,
    })
  );
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse(200, 'Current user retrieved successfully', {
      user: req.user,
    })
  );
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updates = {};
  if (Object.hasOwn(req.validatedBody, 'name')) {
    updates.name = req.validatedBody.name;
  }
  if (Object.hasOwn(req.validatedBody, 'phone')) {
    updates.phone = req.validatedBody.phone;
  }
  if (Object.hasOwn(req.validatedBody, 'profileImage')) {
    updates.profileImage = req.validatedBody.profileImage;
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.auth.userId,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!updatedUser) {
    throw new ApiError(404, 'User not found.');
  }

  res.status(200).json(
    new ApiResponse(200, 'Profile updated successfully', {
      user: toPublicUser(updatedUser),
    })
  );
});
