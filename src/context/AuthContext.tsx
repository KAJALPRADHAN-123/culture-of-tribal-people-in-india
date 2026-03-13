import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  name: string;
  email: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => string | null;
  register: (name: string, email: string, password: string) => string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const ADMIN_EMAIL = "kajalpradhan@700gmail.com";
const ADMIN_PASSWORD = "nisha@1234";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tribal_current_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (email: string, password: string): string | null => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser = { name: "Admin", email, isAdmin: true };
      setUser(adminUser);
      localStorage.setItem("tribal_current_user", JSON.stringify(adminUser));
      return null;
    }
    const users = JSON.parse(localStorage.getItem("tribal_users") || "[]");
    const found = users.find((u: any) => u.email === email && u.password === password);
    if (!found) return "Invalid email or password";
    const u = { name: found.name, email: found.email, isAdmin: false };
    setUser(u);
    localStorage.setItem("tribal_current_user", JSON.stringify(u));
    return null;
  };

  const register = (name: string, email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem("tribal_users") || "[]");
    if (users.find((u: any) => u.email === email)) return "Email already registered";
    users.push({ name, email, password });
    localStorage.setItem("tribal_users", JSON.stringify(users));
    const u = { name, email, isAdmin: false };
    setUser(u);
    localStorage.setItem("tribal_current_user", JSON.stringify(u));
    return null;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tribal_current_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
