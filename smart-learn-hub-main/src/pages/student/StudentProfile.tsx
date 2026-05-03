import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { departments } from "@/lib/mockData";
import { User as UserIcon, Mail, Building, Hash, Pencil, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const StudentProfile = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "Sri Nithish");
  const [email, setEmail] = useState(user?.email || "");
  const [regNumber, setRegNumber] = useState(user?.regNumber || "");
  const [department, setDepartment] = useState(user?.department || "");

  if (!user) return null;

  const handleSave = () => {
    updateProfile({ name, email, regNumber, department });
    setEditing(false);
    toast.success("Profile updated successfully!");
  };

  const fields = [
    { icon: UserIcon, label: "Full Name", value: name, setter: setName, type: "text" },
    { icon: Mail, label: "Email", value: email, setter: setEmail, type: "email" },
    { icon: Hash, label: "Registration Number", value: regNumber, setter: setRegNumber, type: "text" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <Button variant="outline" onClick={editing ? handleSave : () => setEditing(true)}
          className="border-primary/30 text-primary hover:bg-primary/10">
          {editing ? <><Save className="h-4 w-4 mr-1" /> Save</> : <><Pencil className="h-4 w-4 mr-1" /> Edit</>}
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
        <div className="gradient-gold p-8 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-primary-foreground/20 border-2 border-primary-foreground/30 flex items-center justify-center text-3xl font-bold text-primary-foreground">
            {name.charAt(0)}
          </div>
          <h2 className="text-xl font-bold text-primary-foreground mt-3">{name}</h2>
          <p className="text-primary-foreground/70 text-sm capitalize">{user.role}</p>
        </div>
        <div className="p-6 space-y-4">
          {fields.map(({ icon: Icon, label, value, setter, type }) => (
            <div key={label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:border-primary/20 transition-colors">
              <Icon className="h-4 w-4 text-primary shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{label}</p>
                {editing ? (
                  <Input type={type} value={value} onChange={e => setter(e.target.value)} className="mt-1 h-8 bg-muted border-border text-sm" />
                ) : (
                  <p className="text-sm font-medium text-card-foreground">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:border-primary/20 transition-colors">
            <Building className="h-4 w-4 text-primary shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Department</p>
              {editing ? (
                <select value={department} onChange={e => setDepartment(e.target.value)} className="mt-1 h-8 w-full rounded-md border border-border bg-muted px-2 text-sm text-foreground">
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              ) : (
                <p className="text-sm font-medium text-card-foreground">{department}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
