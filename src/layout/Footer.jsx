import { ArrowUp, Mail, Heart } from "lucide-react";
import ScrollReveal from "@/Components/ScrollReveal";

const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.263.82-.583 0-.288-.01-1.05-.015-2.06-3.338.725-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.755-1.333-1.755-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.997.108-.775.42-1.305.762-1.605-2.665-.303-5.467-1.335-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.125-.303-.535-1.525.115-3.176 0 0 1.005-.322 3.3 1.23a11.45 11.45 0 0 1 3.005-.405c1.02.005 2.045.138 3.005.405 2.28-1.552 3.285-1.23 3.285-1.23.655 1.65.245 2.873.12 3.176.77.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.105.81 2.23 0 1.605-.015 2.9-.015 3.295 0 .325.21.705.825.585C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.036-1.852-3.036-1.853 0-2.136 1.445-2.136 2.94v5.665H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.269 2.37 4.269 5.452v6.291zM5.337 7.433c-1.144 0-2.069-.927-2.069-2.07 0-1.143.925-2.069 2.069-2.069 1.143 0 2.07.926 2.07 2.069 0 1.143-.927 2.07-2.07 2.07zM7.119 20.452H3.554V9h3.565v11.452z" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experiences" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { icon: GitHubIcon, href: "https://github.com", label: "GitHub" },
  { icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: TwitterIcon, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:ashutoshkumar21112004@gmail.com", label: "Email" },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-background/95 pt-16 pb-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/60">
            {/* Column 1 - Brand info */}
            <div className="md:col-span-2 space-y-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="text-2xl font-bold tracking-tight text-foreground hover:text-primary transition-colors inline-block"
              >
                Ashutosh Kumar<span className="text-primary">.</span>
              </a>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                Computer Science student & web developer dedicated to building clean,
                responsive, and user-friendly web applications.
              </p>
              {/* Social badges */}
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-primary/50 hover:bg-slate-800 text-slate-300 hover:text-primary transition-all duration-300 flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2 - Navigation Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Contact & Availability */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Status
              </h3>
              <div className="glass p-4 rounded-2xl border border-primary/20 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold text-foreground">
                    Available for Work
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-normal">
                  Open for internship, freelance, and developer opportunities.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} Ashutosh Kumar. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline-block mx-0.5" />
            <span>& React.</span>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-800 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 group cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
