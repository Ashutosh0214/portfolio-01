import { useEffect, useRef, useState } from "react";
import { Button } from "@/Components/Button";
import { AnimatedBorderButton } from "@/Components/AnimatedBorderButton";
import scrollToHash from "@/utils/scrollTo";
import SplitText from "@/Components/SplitText";
import { ArrowRight, Download, ChevronDown, X } from "lucide-react";

const resumeUrl = "/Ashutosh_Resume%20(7).pdf";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

const GitHub = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.263.82-.583 0-.288-.01-1.05-.015-2.06-3.338.725-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.755-1.333-1.755-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.997.108-.775.42-1.305.762-1.605-2.665-.303-5.467-1.335-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.125-.303-.535-1.525.115-3.176 0 0 1.005-.322 3.3 1.23a11.45 11.45 0 0 1 3.005-.405c1.02.005 2.045.138 3.005.405 2.28-1.552 3.285-1.23 3.285-1.23.655 1.65.245 2.873.12 3.176.77.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.105.81 2.23 0 1.605-.015 2.9-.015 3.295 0 .325.21.705.825.585C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const LinkedIn = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.036-1.852-3.036-1.853 0-2.136 1.445-2.136 2.94v5.665H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.269 2.37 4.269 5.452v6.291zM5.337 7.433c-1.144 0-2.069-.927-2.069-2.07 0-1.143.925-2.069 2.069-2.069 1.143 0 2.07.926 2.07 2.069 0 1.143-.927 2.07-2.07 2.07zM7.119 20.452H3.554V9h3.565v11.452z" />
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const dotOpacity = 0.4;

const createFloatingDots = () => {
  const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  return Array.from({ length: 30 }, (_, index) => {
    const seed = index * 12.9898;

    return {
      id: index,
      left: `${seededRandom(seed) * 100}%`,
      top: `${seededRandom(seed + 78.233) * 100}%`,
      duration: `${15 + seededRandom(seed + 1.234) * 20}s`,
      delay: `${seededRandom(seed + 2.345) * 2}s`,
    };
  });
};

export const Hero = () => {
  const [floatingDots] = useState(createFloatingDots);
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);
  const resumeDialogRef = useRef(null);

  useEffect(() => {
    const dialog = resumeDialogRef.current;
    if (!dialog) return;

    if (isResumePreviewOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isResumePreviewOpen && dialog.open) {
      dialog.close();
    }
  }, [isResumePreviewOpen]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />

      {/* Floating Animated Dots */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingDots.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: "#20b2a6",
              left: dot.left,
              top: dot.top,
              opacity: dotOpacity,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 lg:-ml-15">
            <div className="animate-fade-in" style={{ animationDelay: "0ms" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-sm text-cyan-400 shadow-sm">
                <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                Computer Science Student • Web Developer
              </span>
            </div>

            {/* Headline & Paragraph */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight space-y-1">
                <SplitText
                  text="Crafting Digital"
                  className="block"
                  highlightWords={["Digital"]}
                  startDelay={0.3}
                  delay={35}
                  duration={0.6}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                />
                <SplitText
                  text="Experience with"
                  className="block"
                  startDelay={1.5}
                  delay={35}
                  duration={0.6}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                />
                <SplitText
                  text="precision."
                  className="block font-serif italic font-normal text-white"
                  startDelay={2.65}
                  delay={35}
                  duration={0.6}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                />
              </h1>
              <div className="text-base text-muted-foreground max-w-lg pt-2">
                <SplitText
                  text="Hi, I'm Ashutosh Kumar — a software engineer specializing in React, Next.js, and TypeScript. I build scalable, performant web applications that users love."
                  className="text-base text-muted-foreground max-w-lg"
                  startDelay={3.65}
                  delay={25}
                  duration={0.8}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 20 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                />
              </div>
            </div>

            {/* Call to Actions */}
            <div
              className="flex flex-wrap gap-5 animate-fade-in"
              style={{ animationDelay: "4500ms" }}
            >
              <Button size="lg" href="#contact" onClick={(e) => { e.preventDefault(); scrollToHash("#contact"); }}>
                Contact Me <ArrowRight className="w-5 h-5 ml-1" />
              </Button>

              <AnimatedBorderButton
                onClick={() => setIsResumePreviewOpen(true)}
              >
                <Download className="w-5 h-5 mr-2 inline-block" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div
              className="flex items-center gap-4 animate-fade-in"
              style={{ animationDelay: "5000ms" }}
            >
              <span className="text-sm font-medium text-muted-foreground">
                Follow:
              </span>
              {[
                { icon: GitHub, href: "https://github.com/Ashutosh0214", label: "GitHub" },
                { icon: LinkedIn, href: "https://www.linkedin.com/in/ashutosh-kumar-3a72022b4", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              ].map((social, idx) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800 text-slate-300 hover:text-primary transition-colors border border-slate-800"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column - Profile Picture Container */}
          <div className="relative animate-fade-in animation-delay-300 flex justify-end">
            <div className="relative max-w-md ml-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/my_pic.png"
                  alt="Ashutosh Kumar"
                  className="w-full aspect-[4/5] object-cover rounded-3xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Available for work</span>
                  </div>
                </div>

                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">1+</div>
                  <div className="text-xs text-muted-foreground">Years Exp.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>

      <dialog
        ref={resumeDialogRef}
        aria-labelledby="resume-preview-title"
        onClose={() => setIsResumePreviewOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsResumePreviewOpen(false);
          }
        }}
        className="h-[85vh] max-h-[52rem] w-11/12 max-w-4xl rounded-2xl border border-slate-700 bg-slate-950 p-0 text-white shadow-2xl backdrop:bg-black/70"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-700 px-5 py-3">
            <h2 id="resume-preview-title" className="text-lg font-semibold">
              CV Preview
            </h2>
            <button
              type="button"
              onClick={() => setIsResumePreviewOpen(false)}
              aria-label="Close CV preview"
              className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <iframe
            title="CV preview"
            src={resumeUrl}
            className="min-h-0 flex-1 bg-white"
          />
          <div className="flex justify-end border-t border-slate-700 p-4">
            <a
              href={resumeUrl}
              download="Ashutosh-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
};