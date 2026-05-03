import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getSharedAssignments, getSubmissions, saveSubmissions } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FileText, Upload, CheckCircle, Clock, Pencil } from "lucide-react";
import { toast } from "sonner";

const StudentAssignments = () => {
  const { user } = useAuth();
  const [submitId, setSubmitId] = useState<string | null>(null);
  const [submissionText, setSubmissionText] = useState("");
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const allAssignments = getSharedAssignments().filter(a =>
    (!a.department || a.department === user?.department) &&
    (!(a as any).assignedTo || (a as any).assignedTo.includes(user?.id))
  );
  const submissions = getSubmissions();

  const isSubmitted = (assignmentId: string) =>
    submissions.some(s => s.assignmentId === assignmentId && s.studentId === user?.id);

  const handleSubmit = (assignmentId: string) => {
    if (!user || (!submissionText.trim())) return;
    const allSubs = getSubmissions();
    allSubs.push({
      assignmentId,
      studentId: user.id,
      studentName: user.name,
      regNumber: user.regNumber,
      department: user.department,
      submittedAt: new Date().toISOString(),
      content: submissionText,
    });
    saveSubmissions(allSubs);
    setSubmitId(null);
    setSubmissionText("");
    toast.success("Assignment submitted successfully!");
  };

  const statusConfig = {
    Pending: { icon: Clock, color: "bg-warning/10 text-warning border-warning/20" },
    Submitted: { icon: Upload, color: "bg-info/10 text-info border-info/20" },
    Graded: { icon: CheckCircle, color: "bg-success/10 text-success border-success/20" },
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Assignments</h1>

      <div className="grid gap-4">
        {allAssignments.map((a) => {
          const submitted = isSubmitted(a.id);
          const status = submitted ? "Submitted" : a.status;
          const { icon: StatusIcon, color } = statusConfig[status] || statusConfig.Pending;
          return (
            <div key={a.id} className="bg-card rounded-xl border border-primary/10 p-5 card-shadow hover:card-shadow-hover gold-border-hover transition-all animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">{a.title}</h3>
                    <p className="text-sm text-muted-foreground">{a.subject} • Due: {a.dueDate}</p>
                    <p className="text-sm text-muted-foreground mt-1">{a.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">Max Marks: {a.maxMarks}</p>
                    {a.status === "Graded" && (
                      <div className="mt-2 text-sm">
                        <span className="font-medium text-success">Score: {a.marks}/{a.maxMarks}</span>
                        {a.feedback && <p className="text-muted-foreground italic mt-0.5">"{a.feedback}"</p>}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
                    <StatusIcon className="h-3 w-3" />{status}
                  </span>
                  {!submitted && a.status === "Pending" && (
                    <Button size="sm" onClick={() => setSubmitId(submitId === a.id ? null : a.id)} className="gradient-gold text-primary-foreground">
                      <Pencil className="h-3.5 w-3.5 mr-1" /> Submit
                    </Button>
                  )}
                </div>
              </div>

              {submitId === a.id && (
                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  <div>
                    <Label className="text-muted-foreground">Submission Text</Label>
                    <Textarea value={submissionText} onChange={e => setSubmissionText(e.target.value)}
                      placeholder="Write your answer or paste a link..."
                      className="mt-1 bg-muted border-border" rows={4} />
                  </div>
                  <div className="flex items-center gap-3">
                    <Input type="file" className="flex-1 bg-muted border-border" />
                    <Button onClick={() => handleSubmit(a.id)} disabled={!submissionText.trim()} className="gradient-gold text-primary-foreground">
                      <Upload className="h-4 w-4 mr-1" /> Submit
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {allAssignments.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground text-sm">
            No assignments available for your department.
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAssignments;
