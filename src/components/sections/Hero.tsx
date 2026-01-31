import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Concept: Dark abstract architecture */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#1a1a1a] via-[#030303] to-[#000000] pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex-1 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-6"
                    >
                        <span className="text-[#C6A87C] text-xs font-bold tracking-[0.3em] uppercase border-b border-[#C6A87C]/30 pb-2">
                            Est. 2024 | Defensa Penal
                        </span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter mb-8"
                    >
                        <h1>
                            <span className="block text-white/40 italic text-4xl md:text-5xl mb-4 font-serif">Defensa</span> 
                            <span className="block text-white font-bold">JURÍDICA</span> 
                            <span className="block text-[#C6A87C] ml-12 md:ml-24">ZERON</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-md text-lg text-zinc-400 mb-12 leading-relaxed font-light border-l border-[#C6A87C] pl-6"
                    >
                        Justicia, experiencia y acompañamiento legal honesto las 24 horas en Pachuca.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-white hover:text-black rounded-none px-10 py-6 text-lg tracking-widest uppercase transition-all duration-300"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Llamar Ahora
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>

                {/* Abstract Visual Element */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="hidden md:block w-1/3 h-[600px] bg-[#111] relative overflow-hidden border-r border-t border-white/10"
                >
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2012&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale contrast-125" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                        <p className="text-white/60 font-display italic text-2xl">"Nulla poena sine lege."</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}