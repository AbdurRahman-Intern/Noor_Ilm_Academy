import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import RouteError from "@/pages/RouteError";

// Each page is its own chunk (code splitting)
const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const CoursesPage = lazy(() => import("@/pages/CoursesPage"));
const CourseDetailPage = lazy(() => import("@/pages/CourseDetailPage"));
const TeachersPage = lazy(() => import("@/pages/TeachersPage"));
const TeacherProfilePage = lazy(() => import("@/pages/TeacherProfilePage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <RouteError />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "about", element: <AboutPage /> },
        { path: "courses", element: <CoursesPage /> },
        { path: "courses/:slug", element: <CourseDetailPage /> },
        { path: "teachers", element: <TeachersPage /> },
        { path: "teachers/:slug", element: <TeacherProfilePage /> },
        { path: "contact", element: <ContactPage /> },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
