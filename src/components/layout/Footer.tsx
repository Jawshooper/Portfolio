import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold mb-3">Josh</h3>
            <p className="text-sm text-muted leading-relaxed">
              Entrepreneur, product builder, and AI-augmented developer.
              Founder of TorchLight AE.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/projects" className="hover:text-foreground transition-colors">Projects</Link></li>
              <li><Link href="/calculator" className="hover:text-foreground transition-colors">Cost Calculator</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">Connect</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href="https://github.com/Jawshooper" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/joshhoper/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} Josh. Built with Next.js, Tailwind CSS, and Claude.
        </div>
      </div>
    </footer>
  );
}
