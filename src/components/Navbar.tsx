import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Menu, X, LogOut, Shield } from "lucide-react";

const navLinks = [
  { to: "/home", label: "Home" },
  { to: "/states", label: "States & Tribes" },
  { to: "/art-dance", label: "Art & Dance" },
  { to: "/festivals", label: "Festivals" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/home" className="font-heading font-bold text-lg text-accent">
          🏛 Tribal Culture India
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-md font-heading text-sm font-medium transition-colors ${
                location.pathname === l.to
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {user?.isAdmin && (
            <Link
              to="/admin"
              className={`px-4 py-2 rounded-md font-heading text-sm font-medium transition-colors flex items-center gap-1 ${
                location.pathname === "/admin"
                  ? "bg-accent text-accent-foreground"
                  : "text-accent hover:bg-muted"
              }`}
            >
              <Shield className="w-4 h-4" /> Admin
            </Link>
          )}
          <button
            onClick={logout}
            className="ml-4 px-4 py-2 rounded-md font-heading text-sm font-medium text-tribal-red hover:bg-muted transition-colors flex items-center gap-1"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-background border-b border-border animate-fade-in">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 font-heading text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              {l.label}
            </Link>
          ))}
          {user?.isAdmin && (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="block px-6 py-3 font-heading text-sm font-medium text-accent hover:bg-muted"
            >
              Admin Dashboard
            </Link>
          )}
          <button
            onClick={() => { logout(); setOpen(false); }}
            className="block w-full text-left px-6 py-3 font-heading text-sm font-medium text-tribal-red hover:bg-muted"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
