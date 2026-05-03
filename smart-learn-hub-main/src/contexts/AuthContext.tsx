import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { UserRole } from "@/lib/types";
import { StoredUser, getUsers, loginUser, signupUser, updateUserProfile, initStore } from "@/lib/store";

interface AuthContextType {
  user: StoredUser | null;
  login: (emailOrReg: string, password: string, role: string) => boolean;
  signup: (data: { name: string; email: string; password: string; regNumber: string; department: string }) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (updates: Partial<StoredUser>) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    initStore();
    const stored = localStorage.getItem("currentUser");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem("currentUser"); }
    }
  }, []);

  const login = (emailOrReg: string, password: string, role: string): boolean => {
    const found = loginUser(emailOrReg, password, role);
    if (found) {
      setUser(found);
      localStorage.setItem("currentUser", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const signup = (data: { name: string; email: string; password: string; regNumber: string; department: string }) => {
    const result = signupUser(data);
    if (result) {
      setUser(result);
      localStorage.setItem("currentUser", JSON.stringify(result));
      return { success: true, message: "Account created!" };
    }
    return { success: false, message: "Email or registration number already exists" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  const updateProfile = useCallback((updates: Partial<StoredUser>) => {
    if (!user) return;
    const updated = updateUserProfile(user.id, updates);
    if (updated) setUser(updated);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
