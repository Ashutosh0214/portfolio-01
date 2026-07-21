import { Button } from "@/Components/Button";
import { Menu } from "lucide-react";

const navLinks = [
    { href: "#About", label: "About" },
    { href: "#Project", label: "Projects" },
    { href: "#Experiences", label: "Experiences" },
    { href: "#Testimonial", label: "Testimonials" },
];

export const NavBar = () => {
    return <header className="fixed top-0 left-0 right-0 bg-transparent py-5">
        < nav className="container mx-auto px-6 flex items-center justify-between">
            <a href="#" className="text-xl font-bold tracking-tight text hover:text-primary">
                PM<span className="text-primary">.</span>
            </a>

            {/* desktop Nav */}

            <div className="hidden md:flex items-center gap-1">
                <div className="glass rounded-full px-2 py-2 flex items-center gap-5">
                    {navLinks.map((link, index) => (
                        <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{link.label}

                        </a>
                    ))}
                </div>
            </div>
            {/* contact Button */}

            <div className="hidden md:block">
                <Button size="sm">contact me</Button>
            </div>

            {/* mobile menu button */}
            <button className=" md:hidden p-2 text-foreground">
                <Menu size={24} />
            </button>
        </nav>

        <div className="md:hidden glass-strong">
            <div className="container mx-auto px-6 py-6 flex-col gap-4">
                {navLinks.map((link, index) => (
                        <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{link.label}

                        </a>
                    ))}

            </div>
        </div>


    </header>
}