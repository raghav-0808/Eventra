export const USER_ROLES = Object.freeze({
  ATTENDEE: 'attendee',
  ORGANIZER: 'organizer',
  SCANNER: 'scanner',
  ADMIN: 'admin',
});

export const ROLE_LABELS = Object.freeze({
  [USER_ROLES.ATTENDEE]: 'Attendee',
  [USER_ROLES.ORGANIZER]: 'Organizer',
  [USER_ROLES.SCANNER]: 'Scanner',
  [USER_ROLES.ADMIN]: 'Admin',
});

export const ROLE_DASHBOARD_PATHS = Object.freeze({
  [USER_ROLES.ATTENDEE]: '/dashboard/attendee',
  [USER_ROLES.ORGANIZER]: '/dashboard/organizer',
  [USER_ROLES.SCANNER]: '/dashboard/scanner',
  [USER_ROLES.ADMIN]: '/dashboard/admin',
});

export const ROLE_BADGE_TONES = Object.freeze({
  [USER_ROLES.ATTENDEE]: 'lime',
  [USER_ROLES.ORGANIZER]: 'cyan',
  [USER_ROLES.SCANNER]: 'neutral',
  [USER_ROLES.ADMIN]: 'error',
});

export const getDashboardPath = (role) =>
  ROLE_DASHBOARD_PATHS[role] ?? ROLE_DASHBOARD_PATHS[USER_ROLES.ATTENDEE];

export const getRoleLabel = (role) => ROLE_LABELS[role] ?? 'Member';
