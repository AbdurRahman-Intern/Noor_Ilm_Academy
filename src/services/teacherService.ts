import { teachers } from '@/data/teachers';
import type { Teacher } from '@/types';

/**
 * Data access layer for teachers (see courseService.ts for the migration note).
 * Future endpoints: GET /api/teachers, GET /api/teachers/:slug
 */
export async function getTeachers(): Promise<Teacher[]> {
  return teachers;
}

export async function getTeacherBySlug(slug: string): Promise<Teacher | undefined> {
  return teachers.find((t) => t.slug === slug);
}

export async function getTeachersByCourse(courseId: string): Promise<Teacher[]> {
  return teachers.filter((t) => t.subjects.includes(courseId));
}
