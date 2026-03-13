import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import loginBg from "@/assets/login-bg.jpg";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (isRegister) {
      if (!name.trim()) { setError("Name is required"); return; }
      const err = register(name, email, password);
      if (err) { setError(err); return; }
      navigate("/home");
    } else {
      const err = login(email, password);
      if (err) { setError(err); return; }
      // check if admin
      if (email === "kajalpradhan@700gmail.com" && password === "nisha@1234") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <img src={loginBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 w-full max-w-md mx-4 animate-fade-up">
        <div className="bg-card/80 backdrop-blur-md rounded-xl border border-border p-8 shadow-2xl">
          <h1 className="font-heading font-bold text-3xl text-center text-accent mb-2">
            {isRegister ? "Join Us" : "Welcome Back"}
          </h1>
          <p className="text-center text-muted-foreground text-sm mb-6">
            {isRegister ? "Create your account" : "Culture of Tribal People in India"}
          </p>
          {error && (
            <div className="bg-destructive/20 border border-destructive/40 text-destructive-foreground text-sm rounded-md p-3 mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  placeholder="Your full name"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full tribal-gradient-gold text-accent-foreground font-heading font-bold py-3 rounded-lg hover:opacity-90 transition-opacity text-lg"
            >
              {isRegister ? "Register" : "Login"}
            </button>
          </form>
          <p className="text-center text-muted-foreground text-sm mt-6">
            {isRegister ? "Already have an account?" : "New user?"}{" "}
            <button
              onClick={() => { setIsRegister(!isRegister); setError(""); }}
              className="text-accent hover:underline font-medium"
            >
              {isRegister ? "Login here" : "Register here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
