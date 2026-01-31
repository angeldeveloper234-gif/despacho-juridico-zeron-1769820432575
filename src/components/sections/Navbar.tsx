import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "#hero", label: "Inicio" },
        { href: "#practice-areas", label: "Áreas de Práctica" },
        { href: "#testimonials", label: "Testimonios" },
        { href: "#contact", label: "Contacto" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="text-2xl font-bold tracking-tighter text-white font-display">
                    ZERON<span className="text-[#C6A87C]">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-xs font-medium uppercase tracking-widest text-zinc-400 hover:text-[#C6A87C] transition-colors font-body"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button 
                        size="sm" 
                        className="bg-[#C6A87C] text-black hover:bg-[#b0936a] rounded-none px-6 font-bold uppercase tracking-wider"
                        onClick={() => window.location.href = '#contact'}
                    >
                        Consulta Gratis
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-[#030303] border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-lg font-display text-zinc-300 hover:text-[#C6A87C] transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button 
                        className="w-full bg-[#C6A87C] text-black rounded-none uppercase tracking-widest"
                        onClick={() => { setIsOpen(false); window.location.href = '#contact'; }}
                    >
                        Llamar Ahora
                    </Button>
                </motion.div>
            )}
        </nav>
    );
}