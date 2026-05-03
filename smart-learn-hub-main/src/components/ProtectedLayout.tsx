import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/lib/types";
import Sidebar from "@/components/Sidebar";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProtectedLayoutProps {
  allowedRole: UserRole;
}

const ProtectedLayout = ({ allowedRole }: ProtectedLayoutProps) => {
  const { user, isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== allowedRole) {
    return <Navigate to={user?.role === "admin" ? "/admin" : "/student"} replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-sidebar border-b border-sidebar-border flex items-center px-4">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-primary">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <span className="ml-3 text-base font-bold gradient-text">SmartCurriculum</span>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <>
          <div className="md:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="md:hidden fixed left-0 top-0 z-50 h-full">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main content */}
      <main className={cn("min-h-screen transition-all duration-300", "md:ml-[240px]", "pt-14 md:pt-0")}>
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
