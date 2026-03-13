import { Mail, Phone, Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border tribal-pattern">
      <div className="container mx-auto px-4 py-12">
        <h2 className="font-heading font-bold text-2xl text-accent text-center mb-8">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <Mail className="w-6 h-6 text-accent" />
            <span className="text-muted-foreground text-sm">Email</span>
            <a href="mailto:kajalpradhan900@gmail.com" className="text-foreground hover:text-accent transition-colors">
              kajalpradhan900@gmail.com
            </a>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Phone className="w-6 h-6 text-accent" />
            <span className="text-muted-foreground text-sm">Mobile</span>
            <a href="tel:6372267165" className="text-foreground hover:text-accent transition-colors">
              6372267165
            </a>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Users className="w-6 h-6 text-accent" />
            <span className="text-muted-foreground text-sm">Project By</span>
            <p className="text-foreground">Kajal Pradhan & Nishashree Mohanty</p>
          </div>
        </div>
        <p className="text-center text-muted-foreground text-xs mt-8">
          © 2026 Culture of Tribal People in India. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
