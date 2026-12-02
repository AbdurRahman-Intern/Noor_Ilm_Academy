import { courses } from '@/data/courses';
import type { Course } from '@/types';

/**
 * Data access layer for courses. UI code calls ONLY these functions.
 * They are async on purpose: to move to a backend (e.g. Laravel), replace the
 * bodies with fetch() calls (GET /api/courses, GET /api/courses/:slug)
 * and no component needs to change.
 */
export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  return courses.find((c) => c.slug === slug);
}

export async function getRelatedCourses(course: Course, limit = 3): Promise<Course[]> {
  return courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, limit);
}
