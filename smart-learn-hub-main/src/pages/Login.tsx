import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/lib/types";
import { departments } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Mail, Lock, AlertCircle, User, Hash, Building } from "lucide-react";
import loginBg from "@/assets/login-bg.jpg";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [emailOrReg, setEmailOrReg] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Signup fields
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupReg, setSignupReg] = useState("");
  const [signupDept, setSignupDept] = useState(departments[0]);

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const ok = login(emailOrReg, password, role);
    if (ok) navigate(role === "admin" ? "/admin" : "/student");
    else setError("Invalid credentials. Check email/reg number, password, and role.");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!signupName || !signupEmail || !signupPassword || !signupReg) {
      setError("All fields are required"); return;
    }
    const result = signup({ name: signupName, email: signupEmail, password: signupPassword, regNumber: signupReg, department: signupDept });
    if (result.success) {
      navigate("/student");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <img src={loginBg} alt="Campus background" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-3xl" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">SmartCurriculum</h1>
          <p className="text-muted-foreground mt-1">Activity & Attendance System</p>
        </div>

        <div className="bg-card/95 backdrop-blur-md rounded-2xl card-shadow border border-primary/10 p-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-card-foreground mb-6">
            {isSignup ? "Create your account" : "Sign in to your account"}
          </h2>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm mb-4">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />{error}
            </div>
          )}
          {success && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-success/10 border border-success/20 text-success text-sm mb-4">
              {success}
            </div>
          )}

          {isSignup ? (
            <form onSubmit={handleSignup} className="space-y-3">
              <div className="space-y-1">
                <Label className="text-foreground text-xs">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Sri Nithish" value={signupName} onChange={e => setSignupName(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-foreground text-xs">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="email" placeholder="your@email.com" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-foreground text-xs">Registration Number</Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="STU2024XXX" value={signupReg} onChange={e => setSignupReg(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-foreground text-xs">Department</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <select value={signupDept} onChange={e => setSignupDept(e.target.value)} className="pl-10 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-foreground text-xs">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="password" placeholder="Create password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <Button type="submit" className="w-full h-11 font-semibold gradient-gold text-primary-foreground hover:opacity-90 transition-opacity">Create Account</Button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email or Registration Number</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" placeholder="Enter email or reg number" value={emailOrReg} onChange={e => setEmailOrReg(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="Enter password" value={password} onChange={e => setPassword(e.target.value)} className="pl-10 bg-muted border-border focus:border-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Role</Label>
                <div className="grid grid-cols-2 gap-3">
                  {(["student", "admin"] as UserRole[]).map(r => (
                    <button type="button" key={r} onClick={() => setRole(r)}
                      className={`py-2.5 px-4 rounded-lg border text-sm font-medium transition-all duration-200 ${
                        role === r ? "border-primary bg-primary/10 text-primary shadow-md shadow-primary/10"
                        : "border-border bg-muted text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      }`}>
                      {r === "student" ? "🎓 Student" : "🛡️ Admin"}
                    </button>
                  ))}
                </div>
              </div>
              <Button type="submit" className="w-full h-11 font-semibold gradient-gold text-primary-foreground hover:opacity-90 transition-opacity">Sign In</Button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-border text-center">
            <button onClick={() => { setIsSignup(!isSignup); setError(""); setSuccess(""); }}
              className="text-sm text-primary hover:underline font-medium">
              {isSignup ? "Already have an account? Sign in" : "New student? Create an account"}
            </button>
            {!isSignup && (
              <p className="text-xs text-muted-foreground mt-2">
                Demo: <span className="font-medium text-primary">student@edu.com</span> / student123 or <span className="font-medium text-primary">admin@edu.com</span> / admin123
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
