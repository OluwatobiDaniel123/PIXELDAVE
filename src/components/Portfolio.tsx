import {useState} from "react";
import {ExternalLink} from "lucide-react";

import portfolioDesign1 from "@/assesst/portfolio-design-1.jpg";
import portfolioVideo1 from "@/assesst/portfolio-video-1.jpg";
import portfolioCopy1 from "@/assesst/portfolio-copy-1.jpg";
import portfolioDesign2 from "@/assesst/portfolio-design-2.jpg";
import portfolioVideo2 from "@/assesst/portfolio-video-2.jpg";
import portfolioCopy2 from "@/assesst/portfolio-copy-2.jpg";

const categories = ["All", "Design", "Video", "Copy"];

const projects = [
    {
        id: 1,
        title: "Neon Nights Branding",
        category: "Design",
        image: portfolioDesign1,
        description: "Complete brand identity for a nightlife venue",
    },
    {
        id: 2,
        title: "Tech Startup Promo",
        category: "Video",
        image: portfolioVideo1,
        description: "90-second product launch video",
    },
    {
        id: 3,
        title: "E-commerce Campaign",
        category: "Copy",
        image: portfolioCopy1,
        description: "Full-funnel copywriting for fashion brand",
    },
    {
        id: 4,
        title: "Album Art Series",
        category: "Design",
        image: portfolioDesign2,
        description: "Visual artwork for indie music collective",
    },
    {
        id: 5,
        title: "Documentary Edit",
        category: "Video",
        image: portfolioVideo2,
        description: "Feature-length documentary post-production",
    },
    {
        id: 6,
        title: "SaaS Website Copy",
        category: "Copy",
        image: portfolioCopy2,
        description: "Website and landing page copywriting",
    },
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

    return (
        <section id="work" className="py-32 px-6 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-primary uppercase tracking-widest text-sm mb-4">Portfolio</p>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mb-8">Selected Work</h2>

                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                                    activeCategory === category
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-card border border-border hover:border-primary"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative overflow-hidden rounded-2xl bg-card border border-border card-hover"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-primary text-sm uppercase tracking-wider mb-2">
                                    {project.category}
                                </span>
                                <h3 className="font-display font-bold text-xl mb-2">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                                <button className="flex items-center gap-2 text-primary hover:gap-3 transition-all duration-300">
                                    View Project <ExternalLink size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
