import { useState } from "react";
import { getSharedNotifications, saveSharedNotifications, getUsers } from "@/lib/store";
import { Notification } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Bell, Trash2, Users, User } from "lucide-react";
import { toast } from "sonner";

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>(getSharedNotifications());
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"info" | "warning" | "success" | "error">("info");
  const [sendTo, setSendTo] = useState<"all" | "specific">("all");
  const [selectedStudent, setSelectedStudent] = useState("");

  const students = getUsers().filter(u => u.role === "student");

  const handleSend = () => {
    if (!title || !message) return;
    const notif: Notification = {
      id: String(Date.now()),
      title: sendTo === "specific" && selectedStudent ? `[To: ${students.find(s => s.id === selectedStudent)?.name}] ${title}` : title,
      message,
      type,
      date: new Date().toISOString().split("T")[0],
      read: false,
    };
    const updated = [notif, ...notifications];
    saveSharedNotifications(updated);
    setNotifications(updated);
    setTitle(""); setMessage("");
    toast.success(sendTo === "all" ? "Notification sent to all students!" : "Notification sent to student!");
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveSharedNotifications(updated);
    setNotifications(updated);
    toast.success("Notification deleted");
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Notifications</h1>

      <div className="bg-card rounded-xl border border-primary/20 p-5 card-shadow animate-fade-in space-y-4">
        <h3 className="font-semibold text-card-foreground flex items-center gap-2"><Send className="h-4 w-4 text-primary" />Send Notification</h3>

        {/* Send to toggle */}
        <div className="flex gap-3">
          <button onClick={() => setSendTo("all")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
              sendTo === "all" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground hover:border-primary/30"
            }`}>
            <Users className="h-3.5 w-3.5" /> All Students
          </button>
          <button onClick={() => setSendTo("specific")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
              sendTo === "specific" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground hover:border-primary/30"
            }`}>
            <User className="h-3.5 w-3.5" /> Specific Student
          </button>
        </div>

        {sendTo === "specific" && (
          <div>
            <Label className="text-muted-foreground">Select Student</Label>
            <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)}
              className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
              <option value="">-- Select --</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.regNumber})</option>)}
            </select>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><Label className="text-muted-foreground">Title</Label><Input value={title} onChange={e => setTitle(e.target.value)} className="mt-1 bg-muted border-border" /></div>
          <div>
            <Label className="text-muted-foreground">Type</Label>
            <select value={type} onChange={e => setType(e.target.value as any)} className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
              <option value="info">Info</option><option value="warning">Warning</option><option value="success">Success</option><option value="error">Error</option>
            </select>
          </div>
        </div>
        <div><Label className="text-muted-foreground">Message</Label><Textarea value={message} onChange={e => setMessage(e.target.value)} className="mt-1 bg-muted border-border" /></div>
        <Button onClick={handleSend} className="gradient-gold text-primary-foreground"><Send className="h-4 w-4 mr-1" />Send Notification</Button>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Sent Notifications</h3>
        {notifications.map(n => (
          <div key={n.id} className="bg-card rounded-xl border border-primary/10 p-4 card-shadow hover:card-shadow-hover gold-border-hover transition-all animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20"><Bell className="h-4 w-4 text-primary" /></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-card-foreground">{n.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{n.date}</span>
                    <Button size="sm" variant="ghost" onClick={() => deleteNotification(n.id)} className="text-destructive hover:bg-destructive/10 h-7 w-7 p-0">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminNotifications;
