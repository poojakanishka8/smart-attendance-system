import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedLayout from "@/components/ProtectedLayout";
import Login from "@/pages/Login";
import StudentDashboard from "@/pages/student/StudentDashboard";
import StudentAttendance from "@/pages/student/StudentAttendance";
import StudentAssignments from "@/pages/student/StudentAssignments";
import StudentActivities from "@/pages/student/StudentActivities";
import StudentActivityTimeline from "@/pages/student/StudentActivityTimeline";
import StudentNotifications from "@/pages/student/StudentNotifications";
import StudentProfile from "@/pages/student/StudentProfile";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminStudents from "@/pages/admin/AdminStudents";
import AdminAttendance from "@/pages/admin/AdminAttendance";
import AdminAssignments from "@/pages/admin/AdminAssignments";
import AdminActivities from "@/pages/admin/AdminActivities";
import AdminActivityTimeline from "@/pages/admin/AdminActivityTimeline";
import AdminNotifications from "@/pages/admin/AdminNotifications";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";

const queryClient = new QueryClient();

// Apply saved theme on load
const ThemeInit = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const theme = localStorage.getItem("sc_theme") || "dark";
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
  }, []);
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ThemeInit>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Navigate to="/login" replace />} />

              <Route element={<ProtectedLayout allowedRole="student" />}>
                <Route path="/student" element={<StudentDashboard />} />
                <Route path="/student/attendance" element={<StudentAttendance />} />
                <Route path="/student/assignments" element={<StudentAssignments />} />
                <Route path="/student/activities" element={<StudentActivities />} />
                <Route path="/student/timeline" element={<StudentActivityTimeline />} />
                <Route path="/student/notifications" element={<StudentNotifications />} />
                <Route path="/student/profile" element={<StudentProfile />} />
              </Route>

              <Route element={<ProtectedLayout allowedRole="admin" />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/students" element={<AdminStudents />} />
                <Route path="/admin/attendance" element={<AdminAttendance />} />
                <Route path="/admin/assignments" element={<AdminAssignments />} />
                <Route path="/admin/activities" element={<AdminActivities />} />
                <Route path="/admin/timeline" element={<AdminActivityTimeline />} />
                <Route path="/admin/notifications" element={<AdminNotifications />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ThemeInit>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
