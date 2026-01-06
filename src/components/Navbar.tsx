import {useState, useEffect} from "react";
import {Menu, X} from "lucide-react";

const navLinks = [
    {label: "Services", href: "#services"},
    {label: "Work", href: "#work"},
    {label: "About", href: "#about"},
    {label: "Contact", href: "#contact"},
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <a href="#" className="font-display font-bold text-2xl">
                    <span className="text-gradient">PIXEL</span>
                    <span className="text-foreground">DAVE</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-transform duration-300"
                    >
                        Hire Me
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-foreground">
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border">
                    <div className="flex flex-col p-6 gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="px-6 py-3 bg-primary text-primary-foreground rounded-full text-center mt-4"
                        >
                            Hire Me
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
