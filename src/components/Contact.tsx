import {Mail, ArrowRight, Instagram, Twitter, Linkedin} from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-32 px-6 relative overflow-hidden noise-overlay">
            {/* Background elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                <p className="text-primary uppercase tracking-widest text-sm mb-4">Get In Touch</p>
                <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl mb-6">
                    Let's Create
                    <br />
                    <span className="text-gradient">Something Amazing</span>
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12">
                    Have a project in mind? I'd love to hear about it. Let's discuss how we can bring your vision to
                    life.
                </p>

                <a
                    href="mailto:hello@pixeldave.com"
                    className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-semibold text-lg rounded-full hover-glow hover:gap-5 transition-all duration-300 group"
                >
                    <Mail className="w-5 h-5" />
                    hello@pixeldave.com
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <div className="flex justify-center gap-6 mt-16">
                    {[
                        {icon: Instagram, href: "#", label: "Instagram"},
                        {icon: Twitter, href: "#", label: "Twitter"},
                        {icon: Linkedin, href: "#", label: "LinkedIn"},
                    ].map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            aria-label={social.label}
                            className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-300"
                        >
                            <social.icon className="w-5 h-5" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
