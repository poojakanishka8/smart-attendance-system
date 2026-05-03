import { useState } from "react";
import { mockActivities, mockStudents } from "@/lib/mockData";
import { Activity } from "@/lib/types";
import ProgressBar from "@/components/ProgressBar";
import DepartmentFilter from "@/components/DepartmentFilter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Save, X } from "lucide-react";

const AdminActivities = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [editId, setEditId] = useState<string | null>(null);
  const [editProgress, setEditProgress] = useState(0);

  const filteredActivities = deptFilter === "All" ? activities : activities.filter(a => a.department === deptFilter || a.department === "All");
  const filteredStudents = deptFilter === "All" ? mockStudents : mockStudents.filter(s => s.department === deptFilter);

  const startEdit = (a: Activity) => { setEditId(a.id); setEditProgress(a.progress); };
  const saveEdit = () => {
    setActivities(prev => prev.map(a => a.id === editId ? { ...a, progress: Math.min(100, Math.max(0, editProgress)) } : a));
    setEditId(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Activities Tracker</h1>
      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      <div className="grid gap-4">
        {filteredActivities.map(a => {
          const isEditing = editId === a.id;
          return (
            <div key={a.id} className="bg-card rounded-xl border border-primary/10 p-5 card-shadow hover:card-shadow-hover gold-border-hover transition-all animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-card-foreground">{a.title}</h3>
                  <p className="text-sm text-muted-foreground">{a.category} • Due: {a.dueDate} • {a.department}</p>
                </div>
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Input type="number" value={editProgress} onChange={e => setEditProgress(Number(e.target.value))} min={0} max={100} className="w-20 bg-muted border-border h-8 text-sm" />
                      <Button size="sm" onClick={saveEdit} className="gradient-gold text-primary-foreground h-7"><Save className="h-3 w-3" /></Button>
                      <Button size="sm" variant="ghost" onClick={() => setEditId(null)} className="h-7"><X className="h-3 w-3" /></Button>
                    </>
                  ) : (
                    <>
                      <span className="text-sm font-bold text-primary">{a.progress}%</span>
                      <Button size="sm" variant="ghost" onClick={() => startEdit(a)} className="text-primary hover:bg-primary/10 h-7 w-7 p-0"><Pencil className="h-3.5 w-3.5" /></Button>
                    </>
                  )}
                </div>
              </div>
              <ProgressBar value={a.progress} variant={a.progress === 100 ? "success" : "primary"} size="md" />
            </div>
          );
        })}
      </div>

      <div className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-semibold text-card-foreground">Student Activity Completion</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Student", "Department", "Activity %"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-primary uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map(s => (
                <tr key={s.id} className="hover:bg-primary/5 transition-colors">
                  <td className="px-5 py-3 text-sm font-medium text-card-foreground">{s.name}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{s.department}</td>
                  <td className="px-5 py-3 w-40">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={s.activityPercent} variant="primary" size="sm" />
                      <span className="text-xs font-medium text-primary">{s.activityPercent}%</span>
                    </div>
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

export default AdminActivities;
