import { useMemo } from "react";

const dotOpacity = 0.4;

export const Hero = () => {
    const floatingDots = useMemo(
        () =>
            Array.from({ length: 30 }, (_, index) => ({
                id: index,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
            })),
        []
    );
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Bg */}
            <div className="absolute inset-0">
                <img src="/hero-bg.jpg" alt="Hero image" className="w-full h-full object-cover opacity-10" />
            </div>
            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />

            {/* green dots */}
            <div>
                {floatingDots.map((dot) => (
                    <div
                        key={dot.id}
                        className="absolute w-1.5 h-1.5 rounded-full "
                        style={{
                            backgroundColor: "#20b2A6",
                            left: dot.left,
                            top: dot.top,
                            opacity: dotOpacity,
                            animation: `slow-drift ${15 + (dot.id % 6) * 2}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 2}s`
                        }}
                    />
                ))}

                {/* Content  */}
                <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* left coulom - text content */}
                        <div className="space-y-8">

                            <div className="animate-fade-in">
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-sm text-cyan-400 shadow-sm">
                                    <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                                    Computer Science Student • Web Developer
                                </span>
                            </div>

                            {/* headline  */}
                            <div>
                                <h1>
                                    Crafting <span className="text-primary glow-text">Digital</span>
                                    <br />
                                    Experience with
                                    <br />
                                    <span className="font-serif italic font-normal text-white"> precision.</span>
                                </h1>
                            </div>

                        </div>
                        {/* right column - profile picture */}
                    </div>
                </div>
            </div>
        </section>
    );
};