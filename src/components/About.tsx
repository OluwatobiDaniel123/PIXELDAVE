const About = () => {
    const stats = [
        {number: "50+", label: "Projects Completed"},
        {number: "5+", label: "Years Experience"},
        {number: "30+", label: "Happy Clients"},
    ];

    return (
        <section id="about" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-primary uppercase tracking-widest text-sm mb-4">About Me</p>
                        <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
                            Pixel-Perfect
                            <br />
                            <span className="text-gradient">Creative Solutions</span>
                        </h2>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                I'm Dave, a multidisciplinary creative who believes in the power of visual storytelling.
                                With a keen eye for detail and a passion for pixel-perfect execution, I help brands
                                stand out in a crowded digital landscape.
                            </p>
                            <p>
                                Whether it's crafting a cohesive brand identity, editing a compelling video, or writing
                                copy that converts—I approach every project with the same dedication to excellence and
                                creative innovation.
                            </p>
                            <p>
                                My process is collaborative, my standards are high, and my goal is always to exceed
                                expectations.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-8 mt-12">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="font-display font-bold text-3xl md:text-4xl text-gradient">
                                        {stat.number}
                                    </p>
                                    <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square rounded-2xl overflow-hidden border border-border">
                            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                <span className="font-display font-bold text-8xl text-gradient">PD</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/30 rounded-full blur-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
