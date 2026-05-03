import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { markAttendanceWithCode, getAttendanceEntries } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Clock } from "lucide-react";
import { toast } from "sonner";

const StudentAttendance = () => {
  const { user } = useAuth();
  const [sessionCode, setSessionCode] = useState("");
  const [entries, setEntries] = useState(getAttendanceEntries().filter(a => user && a.studentId === user.id));

  const handleMark = () => {
    if (!sessionCode.trim() || !user) return;
    const result = markAttendanceWithCode(sessionCode.trim().toUpperCase(), user);
    if (result.success) {
      toast.success(result.message);
      setEntries(getAttendanceEntries().filter(a => a.studentId === user.id));
      setSessionCode("");
    } else {
      toast.error(result.message);
    }
  };

  const refreshEntries = () => {
    if (user) setEntries(getAttendanceEntries().filter(a => a.studentId === user.id));
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Attendance</h1>

      {/* Your Info */}
      <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
        <h3 className="font-semibold text-card-foreground mb-4">Your Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label className="text-muted-foreground">Name</Label>
            <p className="mt-1 text-sm font-medium text-card-foreground bg-muted rounded-md px-3 py-2 border border-border">{user?.name}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Registration Number</Label>
            <p className="mt-1 text-sm font-medium text-card-foreground bg-muted rounded-md px-3 py-2 border border-border">{user?.regNumber}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Department</Label>
            <p className="mt-1 text-sm font-medium text-card-foreground bg-muted rounded-md px-3 py-2 border border-border">{user?.department}</p>
          </div>
        </div>
      </div>

      {/* Mark Attendance with Session Code */}
      <div className="bg-card rounded-xl border border-accent/20 p-5 card-shadow animate-fade-in">
        <h3 className="font-semibold text-card-foreground mb-1 flex items-center gap-2">
          <Clock className="h-5 w-5 text-accent" /> Mark Attendance — Enter Session Code
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Enter the temporary code provided by your teacher to mark yourself as present.
        </p>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Label className="text-muted-foreground">Session Code</Label>
            <Input
              value={sessionCode}
              onChange={e => setSessionCode(e.target.value.toUpperCase())}
              placeholder="e.g. ABC123"
              className="mt-1 bg-muted border-border text-lg tracking-widest font-mono uppercase"
              maxLength={8}
            />
          </div>
          <Button onClick={handleMark} disabled={!sessionCode.trim()} className="gradient-gold text-primary-foreground h-10">
            <CheckCircle className="h-4 w-4 mr-1" /> Mark Present
          </Button>
        </div>
        <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-muted/50 border border-border text-xs text-muted-foreground">
          <AlertCircle className="h-4 w-4 shrink-0 text-warning mt-0.5" />
          <span>You can only mark yourself as <strong className="text-success">Present</strong>. If you don't enter the code during the session, you'll be marked as Absent automatically.</span>
        </div>
      </div>

      {/* Attendance History */}
      <div className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-card-foreground">Attendance History</h3>
          <Button size="sm" variant="ghost" onClick={refreshEntries} className="text-primary hover:bg-primary/10 text-xs">Refresh</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="text-left px-5 py-3 text-xs font-semibold text-primary uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-primary uppercase tracking-wider">Subject</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-primary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {entries.length === 0 ? (
                <tr><td colSpan={3} className="px-5 py-8 text-center text-muted-foreground text-sm">No attendance records yet. Enter a session code to mark your first attendance.</td></tr>
              ) : entries.map((r, i) => (
                <tr key={i} className="hover:bg-primary/5 transition-colors">
                  <td className="px-5 py-3 text-sm text-card-foreground">{r.date}</td>
                  <td className="px-5 py-3 text-sm text-card-foreground">{r.subject}</td>
                  <td className="px-5 py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium border bg-success/10 text-success border-success/20">
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
