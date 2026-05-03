import { useState } from "react";
import { mockActivities } from "@/lib/mockData";
import { Activity } from "@/lib/types";
import ProgressBar from "@/components/ProgressBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Zap, BookOpen, Trophy, Pencil, Save, X } from "lucide-react";

const categoryIcons: Record<string, typeof Zap> = {
  Technical: Zap,
  Academic: BookOpen,
  "Extra-curricular": Trophy,
};

const StudentActivities = () => {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [editId, setEditId] = useState<string | null>(null);
  const [editProgress, setEditProgress] = useState(0);

  const startEdit = (a: Activity) => { setEditId(a.id); setEditProgress(a.progress); };
  const saveEdit = () => {
    setActivities(prev => prev.map(a => a.id === editId ? { ...a, progress: Math.min(100, Math.max(0, editProgress)) } : a));
    setEditId(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Activities</h1>
      <div className="grid gap-4">
        {activities.map((a) => {
          const Icon = categoryIcons[a.category] || Zap;
          const isEditing = editId === a.id;
          return (
            <div key={a.id} className="bg-card rounded-xl border border-primary/10 p-5 card-shadow hover:card-shadow-hover gold-border-hover transition-all animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-card-foreground">{a.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded-full">{a.category}</span>
                      {!isEditing && (
                        <Button size="sm" variant="ghost" onClick={() => startEdit(a)} className="text-primary hover:bg-primary/10 h-7 w-7 p-0"><Pencil className="h-3.5 w-3.5" /></Button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{a.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">Due: {a.dueDate}</p>
                  <div className="mt-3 flex items-center gap-3">
                    {isEditing ? (
                      <div className="flex items-center gap-2 flex-1">
                        <Input type="number" value={editProgress} onChange={e => setEditProgress(Number(e.target.value))} min={0} max={100} className="w-20 bg-muted border-border h-8 text-sm" />
                        <span className="text-sm text-muted-foreground">%</span>
                        <Button size="sm" onClick={saveEdit} className="gradient-gold text-primary-foreground h-7"><Save className="h-3 w-3 mr-1" />Save</Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditId(null)} className="h-7"><X className="h-3 w-3" /></Button>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1">
                          <ProgressBar value={a.progress} variant={a.progress === 100 ? "success" : a.progress >= 50 ? "primary" : "warning"} size="md" />
                        </div>
                        <span className="text-sm font-semibold text-primary">{a.progress}%</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentActivities;
