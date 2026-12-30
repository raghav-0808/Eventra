const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[0-9\s\-()]{7,20}$/;

export const isValidEmail = (value) => EMAIL_REGEX.test(String(value ?? '').trim());

export const isValidPhone = (value) => {
  const trimmed = String(value ?? '').trim();
  return trimmed === '' || PHONE_REGEX.test(trimmed);
};

export const isValidHttpUrl = (value) => {
  const trimmed = String(value ?? '').trim();
  if (trimmed === '') return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Enter your password.';
  }
  return errors;
};

export const validateRegisterForm = ({ name, email, password, confirmPassword, phone, role }) => {
  const errors = {};
  const trimmedName = String(name ?? '').trim();

  if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (trimmedName.length > 80) {
    errors.name = 'Name cannot exceed 80 characters.';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password || password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = 'Include uppercase, lowercase, and a number.';
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid phone number (7–20 digits).';
  }

  if (role !== 'attendee' && role !== 'organizer') {
    errors.role = 'Choose Attendee or Organizer.';
  }

  return errors;
};

export const validateForgotPasswordForm = ({ email }) => {
  const errors = {};
  if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  return errors;
};

export const validateProfileForm = ({ name, phone, profileImage }) => {
  const errors = {};
  const trimmedName = String(name ?? '').trim();

  if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (trimmedName.length > 80) {
    errors.name = 'Name cannot exceed 80 characters.';
  }

  if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid phone number (7–20 digits).';
  }

  if (!isValidHttpUrl(profileImage)) {
    errors.profileImage = 'Use a valid http:// or https:// image URL.';
  }

  return errors;
};

export const mapServerFieldErrors = (details) => {
  if (!Array.isArray(details)) return {};
  return details.reduce((acc, item) => {
    if (item?.field && item?.message && !acc[item.field]) {
      acc[item.field] = item.message;
    }
    return acc;
  }, {});
};
