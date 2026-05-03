import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, ClipboardCheck, FileText, Activity, Bell, User, LogOut, GraduationCap,
  ChevronLeft, ChevronRight, Users, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const prefix = user.role === "admin" ? "/admin" : "/student";

  const studentLinks = [
    { to: `${prefix}`, label: "Dashboard", icon: LayoutDashboard },
    { to: `${prefix}/attendance`, label: "Attendance", icon: ClipboardCheck },
    { to: `${prefix}/assignments`, label: "Assignments", icon: FileText },
    { to: `${prefix}/activities`, label: "Activities", icon: Activity },
    { to: `${prefix}/timeline`, label: "Timeline", icon: Clock },
    { to: `${prefix}/notifications`, label: "Notifications", icon: Bell },
    { to: `${prefix}/profile`, label: "Profile", icon: User },
  ];

  const adminLinks = [
    { to: `${prefix}`, label: "Dashboard", icon: LayoutDashboard },
    { to: `${prefix}/students`, label: "Students", icon: Users },
    { to: `${prefix}/attendance`, label: "Attendance", icon: ClipboardCheck },
    { to: `${prefix}/assignments`, label: "Assignments", icon: FileText },
    { to: `${prefix}/activities`, label: "Activities", icon: Activity },
    { to: `${prefix}/timeline`, label: "Timeline", icon: Clock },
    { to: `${prefix}/notifications`, label: "Notifications", icon: Bell },
  ];

  const links = user.role === "admin" ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen z-50 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-16 border-b border-sidebar-border shrink-0">
        <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
          <GraduationCap className="h-6 w-6 text-primary" />
        </div>
        {!collapsed && (
          <span className="text-base font-bold gradient-text tracking-tight whitespace-nowrap">
            SmartCurriculum
          </span>
        )}
      </div>

      {/* User info */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
          <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              title={collapsed ? link.label : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-primary/15 text-primary border border-primary/25 shadow-sm"
                  : "text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent border border-transparent"
              )}
            >
              <link.icon className={cn("h-[18px] w-[18px] shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
              {!collapsed && <span className="truncate">{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-2 py-3 border-t border-sidebar-border space-y-1">
        {/* Theme Toggle */}
        <div className={cn("flex items-center px-3 py-2", collapsed ? "justify-center" : "gap-3")}>
          <ThemeToggle />
          {!collapsed && <span className="text-xs text-muted-foreground">Theme</span>}
        </div>
        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all w-full border border-transparent"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all w-full border border-transparent"
        >
          {collapsed ? <ChevronRight className="h-4 w-4 shrink-0" /> : <ChevronLeft className="h-4 w-4 shrink-0" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
