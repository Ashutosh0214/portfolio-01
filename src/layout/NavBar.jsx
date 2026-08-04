import { Button } from "@/Components/Button";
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

    const handleLinkClick = () => setIsMobileMenuOpen(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/60 bg-background/80 backdrop-blur-md py-5">
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a href="#" className="text-xl font-bold tracking-tight text-foreground hover:text-primary">
                    Ashutosh Kumar<span className="text-primary"></span>
                </a>

            {/* desktop Nav */}

            <div className="hidden md:flex items-center gap-1">
                <div className="glass rounded-full px-2 py-2 flex items-center gap-5">
                    {navLinks.map((link, index) => (
                        <a href={link.href} key={index} onClick={handleLinkClick} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
            {/* contact Button */}

            <div className="hidden md:block">
                <Button size="sm" href="#contact" onClick={handleLinkClick}>Contact Me</Button>
            </div>

            {/* mobile menu button */}
            <button
                className="md:hidden p-2 text-foreground cursor-pointer"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            </nav>

        {/* mobile Menu */}
        {isMobileMenuOpen && (
            <div className="md:hidden glass animate-fade-in">
                <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                                        {navLinks.map((link, index) => (
                                            <a
                                                href={link.href}
                                                key={index}
                                                onClick={handleLinkClick}
                                                className="text-lg text-muted-foreground hover:text-foreground py-2"
                                            >
                                                {link.label}
                                            </a>
                                        ))}
                </div>
            </div>
        )}

        </header>
    );
};