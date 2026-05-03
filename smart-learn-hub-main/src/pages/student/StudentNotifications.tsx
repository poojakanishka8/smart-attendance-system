import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getSharedNotifications, saveSharedNotifications, getAttendanceEntries, getSessions } from "@/lib/store";
import { Notification } from "@/lib/types";
import { AlertTriangle, Info, CheckCircle, XCircle, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const typeConfig = {
  warning: { icon: AlertTriangle, color: "bg-warning/10 text-warning border-warning/20" },
  error: { icon: XCircle, color: "bg-destructive/10 text-destructive border-destructive/20" },
  success: { icon: CheckCircle, color: "bg-success/10 text-success border-success/20" },
  info: { icon: Info, color: "bg-primary/10 text-primary border-primary/20" },
};

const StudentNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(getSharedNotifications());
  const [, setTick] = useState(0);

  // Check low attendance and add warning
  useEffect(() => {
    if (!user) return;
    const entries = getAttendanceEntries().filter(a => a.studentId === user.id);
    const sessions = getSessions().filter(s => s.department === user.department);
    if (sessions.length >= 3) {
      const presentCount = entries.length;
      const percent = Math.round((presentCount / sessions.length) * 100);
      if (percent < 75) {
        const existing = getSharedNotifications();
        const alreadyWarned = existing.find(n => n.id === `low-att-${user.id}`);
        if (!alreadyWarned) {
          const warning: Notification = {
            id: `low-att-${user.id}`,
            title: "⚠️ Low Attendance Warning",
            message: `Your attendance is at ${percent}% which is below the 75% threshold. Please improve your attendance to avoid academic penalties.`,
            type: "warning",
            date: new Date().toISOString().split("T")[0],
            read: false,
          };
          const updated = [warning, ...existing];
          saveSharedNotifications(updated);
          setNotifications(updated);
        }
      }
    }
  }, [user]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNotifications(getSharedNotifications());
      setTick(t => t + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    saveSharedNotifications(updated);
    setNotifications(updated);
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveSharedNotifications(updated);
    setNotifications(updated);
    toast.success("Notification deleted");
  };

  const markAllRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    saveSharedNotifications(updated);
    setNotifications(updated);
    toast.success("All notifications marked as read");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-muted-foreground">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
          )}
        </div>
        {unreadCount > 0 && (
          <Button size="sm" variant="outline" onClick={markAllRead} className="border-primary/30 text-primary hover:bg-primary/10">
            <Eye className="h-3.5 w-3.5 mr-1" /> Mark All Read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map(n => {
          const { icon: Icon, color } = typeConfig[n.type];
          return (
            <div key={n.id}
              className={`bg-card rounded-xl border p-4 card-shadow transition-all animate-fade-in hover:card-shadow-hover ${
                !n.read ? "border-l-4 border-primary/40" : "opacity-70 border-border"
              }`}>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border ${color}`}><Icon className="h-4 w-4" /></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-card-foreground">{n.title}</h3>
                    <span className="text-xs text-muted-foreground">{n.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!n.read && (
                    <Button size="sm" variant="ghost" onClick={() => markAsRead(n.id)} className="text-primary hover:bg-primary/10 h-7 w-7 p-0" title="Mark as read">
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => deleteNotification(n.id)} className="text-destructive hover:bg-destructive/10 h-7 w-7 p-0" title="Delete">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
        {notifications.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground text-sm">No notifications yet.</div>
        )}
      </div>
    </div>
  );
};

export default StudentNotifications;
