import {Palette, Video, PenTool} from "lucide-react";

const services = [
    {
        icon: Palette,
        title: "Graphic Design",
        description: "Brand identities, logos, marketing materials, and visual systems that make lasting impressions.",
        color: "text-primary",
    },
    {
        icon: Video,
        title: "Video Editing",
        description: "Dynamic edits, motion graphics, and post-production that bring your stories to life.",
        color: "text-secondary",
    },
    {
        icon: PenTool,
        title: "Copywriting",
        description: "Compelling copy that connects, converts, and captures your brand's unique voice.",
        color: "text-foreground",
    },
];

const Services = () => {
    return (
        <section id="services" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-20">
                    <p className="text-primary uppercase tracking-widest text-sm mb-4">What I Do</p>
                    <h2 className="font-display font-bold text-4xl md:text-6xl">Creative Services</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className="group p-8 bg-card rounded-2xl border border-border card-hover border-gradient"
                            style={{animationDelay: `${index * 0.1}s`}}
                        >
                            <service.icon
                                className={`w-12 h-12 ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}
                            />
                            <h3 className="font-display font-bold text-2xl mb-4">{service.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
