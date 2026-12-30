export const API_PREFIX = '/api/v1';

export const EVENT_CATEGORIES = Object.freeze([
  'college',
  'hackathon',
  'concert',
  'workshop',
  'sports',
  'other',
]);

export const USER_ROLES = Object.freeze({
  ATTENDEE: 'attendee',
  ORGANIZER: 'organizer',
  SCANNER: 'scanner',
  ADMIN: 'admin',
});

export const ALL_USER_ROLES = Object.freeze(Object.values(USER_ROLES));

export const PUBLIC_REGISTRATION_ROLES = Object.freeze([
  USER_ROLES.ATTENDEE,
  USER_ROLES.ORGANIZER,
]);

export const RESTRICTED_REGISTRATION_ROLES = Object.freeze([
  USER_ROLES.SCANNER,
  USER_ROLES.ADMIN,
]);
