/**
 * Contracts for FUTURE features (student portal, teacher portal, admin dashboard,
 * Zoom scheduling, attendance). Nothing in the UI uses these yet. They exist so a
 * backend API (e.g. Laravel) and the portals can be added without reshaping the
 * frontend. See src/features/_future/README.md.
 */

export type EnrollmentStatus = 'new' | 'contacted' | 'scheduled' | 'active' | 'closed';

/** An enrollment inquiry, e.g. POST /api/inquiries */
export interface EnrollmentInquiry {
  id: string;
  studentName: string;
  courseId: string;
  preferredLanguage: string;
  message?: string;
  status: EnrollmentStatus;
  createdAt: string; // ISO date
}

/** A scheduled Zoom lesson, e.g. GET /api/students/me/sessions */
export interface ClassSession {
  id: string;
  courseId: string;
  teacherId: string;
  studentIds: string[];
  startsAt: string; // ISO date
  durationMinutes: number;
  zoomUrl: string;
}

export interface AttendanceRecord {
  sessionId: string;
  studentId: string;
  status: 'present' | 'absent' | 'late' | 'excused';
}
