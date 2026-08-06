import { Quote, Star } from "lucide-react";
import ScrollReveal from "@/Components/ScrollReveal";

const testimonials = [
  {
    name: "shikhar Tripathi",
    role: "Senior Full Stack Engineer",
    company: "Tech Solutions Inc.",
    content:
      "Ashutosh demonstrates exceptional enthusiasm, fast learning ability, and clean code principles. His attention to modern UI/UX design and React state management is impressive.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    name: "Harsh Mukharjee",
    role: "Product Manager",
    company: "Innovate Labs",
    content:
      "Working with Ashutosh was a seamless experience. He delivered responsive components on time with great attention to detail and clear communication throughout the project.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  {
    name: "vickey pandey",
    role: "UI/UX Lead",
    company: "Creative Studio",
    content:
      "Ashutosh bridges design and engineering effortlessly. The smooth micro-animations and component structure he built for our web portal elevated the entire product experience.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Testimonials & Endorsements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Trusted by clients and{" "}
            <span className="font-serif italic font-normal text-white">
              collaborators.
            </span>
          </h2>
          <p className="text-muted-foreground">
            Here is what mentors, teammates, and clients say about working together on web development projects.
          </p>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <ScrollReveal key={idx} delay={0.15 * (idx + 1)}>
              <div className="glass p-8 rounded-3xl flex flex-col justify-between relative group glow-border h-full">
                <Quote className="w-10 h-10 text-primary/30 mb-4 group-hover:text-primary transition-colors" />

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed italic mb-6">
                  "{item.content}"
                </p>

                {/* Reviewer Profile */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/40">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-primary/40"
                  />
                  <div>
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.role} • {item.company}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};