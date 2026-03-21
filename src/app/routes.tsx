import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Login from "./pages/Login";
import SignupSelect from "./pages/SignupSelect";
import StudentSignup from "./pages/student/StudentSignup";
import ProfessorSignup from "./pages/professor/ProfessorSignup";
import StudentDashboard from "./pages/student/StudentDashboard";
import ProfessorDashboard from "./pages/professor/ProfessorDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PasswordReset from "./pages/PasswordReset";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Login },
      { path: "login", Component: Login },
      { path: "password-reset", Component: PasswordReset },
      { path: "signup", Component: SignupSelect },
      { path: "signup/student", Component: StudentSignup },
      { path: "signup/professor", Component: ProfessorSignup },
      { path: "student/*", Component: StudentDashboard },
      { path: "professor/*", Component: ProfessorDashboard },
      { path: "admin/*", Component: AdminDashboard },
      { path: "*", Component: NotFound },
    ],
  },
]);
