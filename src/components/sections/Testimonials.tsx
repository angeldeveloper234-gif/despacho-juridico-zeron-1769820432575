import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        author: "Sandra Lisbeth Armenta",
        quote: "Honestidad y firmeza en cada etapa del proceso. Recuperé mi tranquilidad.",
        image: "https://images.unsplash.com/photo-1554151228-14d9def656ec?q=80&w=1372&auto=format&fit=crop"
    },
    {
        author: "Jaime Espinosa",
        quote: "La atención inmediata 24/7 fue crucial para mi caso penal.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] text-white">
            {testimonials.map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row min-h-[60vh]">
                    {/* Image Side - Alternating */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className={`w-full md:w-1/2 relative h-[50vh] md:h-auto ${index % 2 === 1 ? 'md:order-2' : ''}`}
                    >
                        <div 
                            className="absolute inset-0 bg-cover bg-center grayscale contrast-125 hover:grayscale-0 transition-all duration-700 ease-in-out"
                            style={{ backgroundImage: `url(${item.image})` }}
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </motion.div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center p-12 md:p-24 bg-[#0a0a0a] border-y border-white/5">
                        <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                        <motion.blockquote 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-4xl font-display leading-tight mb-8"
                        >
                            "{item.quote}"
                        </motion.blockquote>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-4"
                        >
                            <div className="h-[1px] w-12 bg-[#C6A87C]" />
                            <cite className="not-italic text-sm uppercase tracking-widest text-zinc-400">
                                {item.author}
                            </cite>
                        </motion.div>
                    </div>
                </div>
            ))}
        </section>
    );
}