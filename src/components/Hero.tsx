import {ArrowDown} from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden noise-overlay">
            {/* Background gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
            <div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-float"
                style={{animationDelay: "-2s"}}
            />

            <div className="relative z-10 text-center max-w-5xl">
                <p className="text-muted-foreground text-lg md:text-xl mb-4 animate-fade-up tracking-widest uppercase">
                    Creative Multidisciplinary
                </p>

                <h1 className="font-display font-extrabold text-6xl md:text-8xl lg:text-9xl leading-none mb-6 animate-fade-up-delay-1">
                    <span className="text-gradient">PIXEL</span>
                    <span className="text-foreground">DAVE</span>
                </h1>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-up-delay-2 font-body">
                    Crafting visual stories through <span className="text-primary">design</span>,{" "}
                    <span className="text-secondary">motion</span>, and <span className="text-foreground">words</span>.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-delay-3">
                    <a
                        href="#work"
                        className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover-glow hover:scale-105 transition-all duration-300"
                    >
                        View My Work
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 border border-border rounded-full hover:border-primary hover:text-primary transition-all duration-300"
                    >
                        Get In Touch
                    </a>
                </div>
            </div>

            <a
                href="#services"
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
            >
                <ArrowDown size={32} />
            </a>
        </section>
    );
};

export default Hero;
