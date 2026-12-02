# Future modules (extension points only)

Nothing here is built, and no screen pretends otherwise. These are the planned modules
and where they plug in. Shared contracts already exist in `src/types/future.ts`
(`EnrollmentInquiry`, `ClassSession`, `AttendanceRecord`).

| Module | Suggested folder | Needs backend for |
|---|---|---|
| Student portal | `features/student/` | login, enrolled courses, schedules, Zoom links, materials, progress |
| Teacher portal | `features/teacher/` | profile, assigned students, schedules, attendance |
| Admin dashboard | `features/admin/` | courses, teachers, inquiries, testimonials, contact details, translations |
| Zoom scheduling | `features/sessions/` | creating meetings (Zoom API), storing `ClassSession` records |

## How to add a module

1. Add routes under a guarded prefix (`/portal/*`, `/admin/*`) in `src/app/router.tsx`
   with a route-guard component that checks the session.
2. Create `src/services/apiClient.ts`: a small `fetch` wrapper using `import.meta.env.VITE_API_URL`,
   with `credentials: 'include'` so a Laravel backend can use httpOnly cookies.
   Do not keep tokens in localStorage.
3. Replace the bodies of `courseService.ts` / `teacherService.ts` with API calls.
   Components already consume these async functions, so they need no changes.
4. Optional: adopt TanStack Query in place of `useAsync` for caching and refetching.

## Enrollment inquiries

Today the contact form opens WhatsApp. With a backend, `POST /api/inquiries` receives an
`EnrollmentInquiry`, and the form can still offer WhatsApp as a second channel.
