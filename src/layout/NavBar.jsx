import { Button } from "@/Components/Button";
import Dock from "@/Components/Dock";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experiences" },
  { href: "#testimonials", label: "Testimonials" },
];

export const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = (href) => {
    setIsMobileMenuOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const dockItems = navLinks.map((link) => ({
    label: link.label,
    icon: <span>{link.label}</span>,
    onClick: () => handleLinkClick(link.href),
  }));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/60 bg-background/80 backdrop-blur-md py-4">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
        >
          Ashutosh Kumar<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav Pill with Dock Magnification Effect */}
        <div className="hidden md:flex items-center justify-center">
          <Dock
            items={dockItems}
            magnification={62}
            baseItemSize={50}
            distance={140}
          />
        </div>

        {/* Contact Button */}
        <div className="hidden md:block">
          <Button size="sm" href="#contact" onClick={() => handleLinkClick("#contact")}>
            Contact Me
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass animate-fade-in border-t border-slate-800/50">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-lg text-muted-foreground hover:text-foreground py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
              className="text-lg text-primary py-2 font-medium"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};