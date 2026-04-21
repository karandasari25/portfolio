import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
              DK
            </div>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Dasari Karan. Crafted with care.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-smooth">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-smooth">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="mailto:karandasari2527@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-primary transition-smooth">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
