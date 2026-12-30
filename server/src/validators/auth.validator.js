import { z } from 'zod';
import { ALL_USER_ROLES, USER_ROLES } from '../constants/index.js';

const PHONE_REGEX = /^[+]?[0-9\s\-()]{7,20}$/;

const optionalPhoneSchema = z
  .string()
  .trim()
  .refine((value) => value === '' || PHONE_REGEX.test(value), {
    message: 'Please provide a valid phone number',
  });

const optionalProfileImageSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (value === '') return true;
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Profile image must be a valid http or https URL' }
  );

export const registerSchema = z
  .object({
    name: z
      .string({ required_error: 'Name is required' })
      .trim()
      .min(2, 'Name must be at least 2 characters long')
      .max(80, 'Name cannot exceed 80 characters'),
    email: z
      .string({ required_error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address')
      .max(254, 'Email is too long'),
    password: z
      .string({ required_error: 'Password is required' })
      .min(8, 'Password must be at least 8 characters long')
      .max(128, 'Password cannot exceed 128 characters')
      .regex(/[a-z]/, 'Password must include at least one lowercase letter')
      .regex(/[A-Z]/, 'Password must include at least one uppercase letter')
      .regex(/[0-9]/, 'Password must include at least one number'),
    phone: optionalPhoneSchema.optional().default(''),
    profileImage: optionalProfileImageSchema.optional().default(''),
    role: z.enum(ALL_USER_ROLES).optional().default(USER_ROLES.ATTENDEE),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z
      .string({ required_error: 'Email is required' })
      .trim()
      .toLowerCase()
      .email('Please provide a valid email address'),
    password: z
      .string({ required_error: 'Password is required' })
      .min(1, 'Password is required'),
  })
  .strict();

export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters long')
      .max(80, 'Name cannot exceed 80 characters')
      .optional(),
    phone: optionalPhoneSchema.optional(),
    profileImage: optionalProfileImageSchema.optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Provide at least one profile field to update (name, phone, or profileImage)',
  });
