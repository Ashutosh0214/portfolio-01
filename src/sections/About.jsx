import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import ScrollReveal from "@/Components/ScrollReveal";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <ScrollReveal delay={0.1}>
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
                Building the future,
                <span className="font-serif italic font-normal text-white">
                  {" "}
                  one component at a time.
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a Computer Science student with a passion for building clean,
                  responsive, and user-friendly web applications. I enjoy turning
                  ideas into real-world projects while constantly improving my
                  skills in modern web technologies.
                </p>
                <p>
                  Currently, I'm focused on React, Next.js, TypeScript, and
                  full-stack development, exploring how thoughtful design and
                  efficient code come together to create meaningful digital
                  experiences. Every project I build is an opportunity to learn
                  something new and push my limits as a developer.
                </p>
                <p>
                  Beyond coding, I'm always exploring emerging technologies,
                  solving programming challenges, and continuously learning to become
                  a better software engineer. I believe that consistency, curiosity,
                  and a willingness to learn are the foundation of great
                  development.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="glass rounded-2xl p-6 glow-border">
                <p className="text-lg font-medium italic text-foreground">
                  "My mission is to create digital experiences that are not just
                  functional, but truly delightful — products that users love to
                  use and developers love to maintain."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <ScrollReveal key={idx} delay={0.1 * (idx + 1)}>
                <div className="glass p-6 rounded-2xl h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};