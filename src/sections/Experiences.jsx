import { Briefcase, GraduationCap, Award, Calendar } from "lucide-react";
import ScrollReveal from "@/Components/ScrollReveal";

const timelineEvents = [
  {
    type: "education",
    icon: GraduationCap,
    title: "B.Tech in Computer Science & Engineering",
    organization: "University Student",
    period: "2022 — Present",
    description:
      "Focusing on computer science fundamentals, software architecture, algorithms, database management, and modern web application development.",
    skills: ["Data Structures", "Algorithms", "Web Dev", "DBMS", "OOP"],
  },
  {
    type: "work",
    icon: Briefcase,
    title: "Frontend Web Developer",
    organization: "Freelance & Projects",
    period: "2024 — Present",
    description:
      "Architecting responsive, high-performance web applications using React, Next.js, TypeScript, and Tailwind CSS with a strong emphasis on sleek UI/UX.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    type: "achievement",
    icon: Award,
    title: "Open Source & Tech Projects",
    organization: "Developer Community",
    period: "2023 — Present",
    description:
      "Developing web utilities, full-stack web applications, and contributing to developer tools with modern JavaScript/TypeScript toolchains.",
    skills: ["Git", "GitHub", "Node.js", "Vite", "EmailJS"],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Experience & Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Building quality with{" "}
            <span className="font-serif italic font-normal text-white">
              purpose & growth.
            </span>
          </h2>
          <p className="text-muted-foreground">
            My journey through computer science education, frontend web development, and hands-on project creation.
          </p>
        </ScrollReveal>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Vertical Timeline Line */}
          <div className="absolute top-0 bottom-0 left-5 md:left-1/2 w-0.5 bg-slate-800/80 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {timelineEvents.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;

              return (
                <ScrollReveal
                  key={idx}
                  delay={0.15 * (idx + 1)}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot / Icon Centered on the Line */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-0 z-20 w-10 h-10 rounded-full bg-slate-900 border border-slate-700/80 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-colors shadow-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>

                  {/* Empty Spacer Column for Desktop Alternating Layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card Column */}
                  <div
                    className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                      isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                    }`}
                  >
                    <div className="glass p-6 md:p-8 rounded-2xl glow-border group hover:border-primary/40 transition-all duration-300">
                      {/* Date & Organization Header */}
                      <div
                        className={`flex flex-wrap items-center gap-2 mb-3 ${
                          isEven ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                          <Calendar className="w-3.5 h-3.5" />
                          {event.period}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">
                          {event.organization}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {event.description}
                      </p>

                      {/* Skill Badges */}
                      <div
                        className={`flex flex-wrap gap-2 ${
                          isEven ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        {event.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1 rounded-full bg-surface text-xs text-muted-foreground border border-border/50 hover:border-primary/40 hover:text-foreground transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};