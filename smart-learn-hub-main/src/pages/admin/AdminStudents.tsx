import { useState } from "react";
import { mockStudents } from "@/lib/mockData";
import { StudentProfile } from "@/lib/types";
import ProgressBar from "@/components/ProgressBar";
import DepartmentFilter from "@/components/DepartmentFilter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Save, X, Trash2 } from "lucide-react";

const AdminStudents = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [students, setStudents] = useState<StudentProfile[]>(mockStudents);
  const [editId, setEditId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<StudentProfile>>({});

  const filtered = deptFilter === "All" ? students : students.filter(s => s.department === deptFilter);

  const startEdit = (s: StudentProfile) => { setEditId(s.id); setEditData({ ...s }); };
  const saveEdit = () => { setStudents(prev => prev.map(s => s.id === editId ? { ...s, ...editData } as StudentProfile : s)); setEditId(null); };
  const deleteStudent = (id: string) => setStudents(prev => prev.filter(s => s.id !== id));

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Manage Students</h1>
      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      <div className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Name", "Reg Number", "Email", "Department", "Sem", "Attendance", "Activity", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-primary uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-primary/5 transition-colors">
                  {editId === s.id ? (
                    <>
                      <td className="px-4 py-2"><Input value={editData.name || ""} onChange={e => setEditData({ ...editData, name: e.target.value })} className="bg-muted border-border h-8 text-sm" /></td>
                      <td className="px-4 py-2"><Input value={editData.regNumber || ""} onChange={e => setEditData({ ...editData, regNumber: e.target.value })} className="bg-muted border-border h-8 text-sm" /></td>
                      <td className="px-4 py-2"><Input value={editData.email || ""} onChange={e => setEditData({ ...editData, email: e.target.value })} className="bg-muted border-border h-8 text-sm" /></td>
                      <td className="px-4 py-2"><Input value={editData.department || ""} onChange={e => setEditData({ ...editData, department: e.target.value })} className="bg-muted border-border h-8 text-sm" /></td>
                      <td className="px-4 py-2"><Input type="number" value={editData.semester || 0} onChange={e => setEditData({ ...editData, semester: Number(e.target.value) })} className="bg-muted border-border h-8 text-sm w-16" /></td>
                      <td className="px-4 py-2"><Input type="number" value={editData.attendancePercent || 0} onChange={e => setEditData({ ...editData, attendancePercent: Number(e.target.value) })} className="bg-muted border-border h-8 text-sm w-16" /></td>
                      <td className="px-4 py-2"><Input type="number" value={editData.activityPercent || 0} onChange={e => setEditData({ ...editData, activityPercent: Number(e.target.value) })} className="bg-muted border-border h-8 text-sm w-16" /></td>
                      <td className="px-4 py-2 space-x-1">
                        <Button size="sm" variant="ghost" onClick={saveEdit} className="text-success hover:bg-success/10 h-7 w-7 p-0"><Save className="h-3.5 w-3.5" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditId(null)} className="text-muted-foreground hover:bg-muted h-7 w-7 p-0"><X className="h-3.5 w-3.5" /></Button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-sm font-medium text-card-foreground">{s.name}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.regNumber}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.email}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.department}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.semester}</td>
                      <td className="px-4 py-3 w-32">
                        <div className="flex items-center gap-2">
                          <ProgressBar value={s.attendancePercent} variant={s.attendancePercent >= 75 ? "success" : "destructive"} size="sm" />
                          <span className="text-xs font-medium text-card-foreground">{s.attendancePercent}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 w-32">
                        <div className="flex items-center gap-2">
                          <ProgressBar value={s.activityPercent} variant="primary" size="sm" />
                          <span className="text-xs font-medium text-card-foreground">{s.activityPercent}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 space-x-1">
                        <Button size="sm" variant="ghost" onClick={() => startEdit(s)} className="text-primary hover:bg-primary/10 h-7 w-7 p-0"><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => deleteStudent(s.id)} className="text-destructive hover:bg-destructive/10 h-7 w-7 p-0"><Trash2 className="h-3.5 w-3.5" /></Button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminStudents;
