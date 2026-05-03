import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, ClipboardCheck, FileText, Activity, Bell, User, LogOut, Menu, X, GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return null;

  const prefix = user.role === "admin" ? "/admin" : "/student";

  const studentLinks = [
    { to: `${prefix}`, label: "Dashboard", icon: LayoutDashboard },
    { to: `${prefix}/attendance`, label: "Attendance", icon: ClipboardCheck },
    { to: `${prefix}/assignments`, label: "Assignments", icon: FileText },
    { to: `${prefix}/activities`, label: "Activities", icon: Activity },
    { to: `${prefix}/notifications`, label: "Notifications", icon: Bell },
    { to: `${prefix}/profile`, label: "Profile", icon: User },
  ];

  const adminLinks = [
    { to: `${prefix}`, label: "Dashboard", icon: LayoutDashboard },
    { to: `${prefix}/students`, label: "Students", icon: User },
    { to: `${prefix}/attendance`, label: "Attendance", icon: ClipboardCheck },
    { to: `${prefix}/assignments`, label: "Assignments", icon: FileText },
    { to: `${prefix}/activities`, label: "Activities", icon: Activity },
    { to: `${prefix}/notifications`, label: "Notifications", icon: Bell },
  ];

  const links = user.role === "admin" ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-primary/20 shadow-lg shadow-primary/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <span className="text-lg font-bold gradient-text hidden sm:block tracking-tight">
              SmartCurriculum
            </span>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-0.5">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary/15 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all ml-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-primary">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-primary/10 bg-background/98 backdrop-blur-md pb-3">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary/10 text-primary border-l-2 border-primary"
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={() => { setMobileOpen(false); handleLogout(); }}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-destructive/5 hover:text-destructive w-full"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
