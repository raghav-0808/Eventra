import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { ALL_USER_ROLES, USER_ROLES } from '../constants/index.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[0-9\s\-()]{7,20}$/;
const URL_REGEX = /^https?:\/\/.+/i;

const sanitizeUserDocument = (_doc, ret) => {
  const safe = { ...ret };
  delete safe.password;
  delete safe.__v;
  return safe;
};

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please provide a valid email address'],
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters long'],
      maxlength: [128, 'Password cannot exceed 128 characters'],
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator(value) {
          return value === '' || PHONE_REGEX.test(value);
        },
        message: 'Please provide a valid phone number',
      },
    },
    role: {
      type: String,
      enum: {
        values: ALL_USER_ROLES,
        message: `Role must be one of: ${ALL_USER_ROLES.join(', ')}`,
      },
      default: USER_ROLES.ATTENDEE,
    },
    profileImage: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator(value) {
          return value === '' || URL_REGEX.test(value);
        },
        message: 'Profile image must be a valid http or https URL',
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
    toJSON: { transform: sanitizeUserDocument },
    toObject: { transform: sanitizeUserDocument },
  }
);

userSchema.pre('save', async function hashPasswordIfModified() {
  if (!this.isModified('password')) {
    return;
  }

  this.password = await bcrypt.hash(this.password, env.bcryptSaltRounds);
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  if (typeof candidatePassword !== 'string' || !this.password) {
    return false;
  }

  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: String(this._id),
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    profileImage: this.profileImage,
    isVerified: this.isVerified,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

export const User = mongoose.models.User ?? mongoose.model('User', userSchema);
