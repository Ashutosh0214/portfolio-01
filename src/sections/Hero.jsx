import { useState } from "react";
import { Button } from "@/components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import {
  ArrowRight,
  Download,
  Send,
} from "lucide-react";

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
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-sm text-cyan-400 shadow-sm">
                <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                Computer Science Student • Web Developer
              </span>
            </div>

            {/* Headline & Paragraph */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight animate-fade-in">
                Crafting <span className="text-primary glow-text">Digital</span>
                <br />
                Experience with
                <br />
                <span className="font-serif italic font-normal text-white">
                  {" "}
                  precision.
                </span>
              </h1>
              <p className="text-base text-muted-foreground max-w-lg animate-fade-in">
                Hi, I'm Ashutosh Kumar — a software engineer specializing in
                React, Next.js, and TypeScript. I build scalable, performant
                web applications that users love.
              </p>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-5 animate-fade-in">
              <Button size="lg">
                Contact Me <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <AnimatedBorderButton>
                <Download className="w-5 h-5 mr-2 inline-block" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in">
              <span className="text-sm font-medium text-muted-foreground">
                Follow:
              </span>
              {[
                { icon: GitHub, href: "https://github.com", label: "GitHub" },
                { icon: LinkedIn, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Send, href: "https://twitter.com", label: "Twitter" },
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
          <div className="flex justify-center">
            {/* Add your profile image component or photo here */}
          </div>
        </div>
      </div>
    </section>
  );
};