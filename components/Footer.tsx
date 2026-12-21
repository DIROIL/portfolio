import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print mt-16 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container mx-auto max-w-5xl px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="muted text-sm">&copy; {year} Keumouo Tadaha Diroil James</p>
        <div className="flex items-center gap-3">
          <a href="https://github.com/DIROIL" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 rounded-lg card card-hover">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/james-keumouo-332b992b5/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg card card-hover">
            <Linkedin size={18} />
          </a>
          <a href="mailto:jameskeumouo@gmail.com" aria-label="Email" className="p-2 rounded-lg card card-hover">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
