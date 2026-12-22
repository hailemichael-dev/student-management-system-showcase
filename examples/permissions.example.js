// Sanitized illustration of centralized Role-Based Access Control (RBAC).
// Demonstrates the single-source-of-truth permission map used by route guards.

export const ROLES = ['ADMIN', 'REGISTRAR', 'TEACHER', 'ACCOUNTANT'];

export const PERMISSIONS_SAMPLE = {
  'dashboard:view': ['ADMIN'],
  'sessions:view-all': ['ADMIN'],
  'audit:read': ['ADMIN'],
  'users:manage': ['ADMIN'],
  'settings:manage': ['ADMIN'],

  'students:manage': ['REGISTRAR'],
  'offerings:manage': ['REGISTRAR'],
  'results:publish': ['REGISTRAR'],
  'transcripts:issue': ['REGISTRAR'],
  'certificates:issue': ['REGISTRAR'],

  'teacher:dashboard': ['TEACHER'],
  'teacher:attendance:manage': ['TEACHER'],
  'teacher:assessments:manage': ['TEACHER'],
  'teacher:reports:read': ['TEACHER'],

  'finance:cycles': ['ACCOUNTANT'],
  'finance:payments': ['ACCOUNTANT'],
  'finance:waivers': ['ACCOUNTANT'],
  'finance:reports': ['ADMIN', 'ACCOUNTANT'],
};

export function canAccess(role, permission) {
  const allowed = PERMISSIONS_SAMPLE[permission] || [];
  return allowed.includes(role);
}
