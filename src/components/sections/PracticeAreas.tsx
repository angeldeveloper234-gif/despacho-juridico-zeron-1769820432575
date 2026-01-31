import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    {
        id: "01",
        title: "Defensa Penal",
        desc: "Atención inmediata 24/7."
    },
    {
        id: "02",
        title: "Juicios de Amparo",
        desc: "Protección de derechos fundamentales."
    },
    {
        id: "03",
        title: "Derecho Familiar",
        desc: "Divorcios y custodia."
    },
    {
        id: "04",
        title: "Asesoría Integral",
        desc: "Estrategia legal preventiva."
    }
];

export function PracticeAreas() {
    return (
        <section id="practice-areas" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                        Áreas de <span className="text-[#C6A87C] italic">Práctica</span>
                    </h2>
                    <div className="h-1 w-24 bg-[#C6A87C]" />
                </motion.div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-t border-white/10 py-12 transition-colors hover:bg-white/5"
                        >
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-sm font-mono text-[#C6A87C]/60 group-hover:text-[#C6A87C] transition-colors">
                                        /{area.id}
                                    </span>
                                    <h3 className="text-3xl md:text-5xl font-display group-hover:translate-x-4 transition-transform duration-500">
                                        {area.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8 md:pr-12">
                                    <p className="text-zinc-500 group-hover:text-zinc-300 transition-colors font-light max-w-xs text-right">
                                        {area.desc}
                                    </p>
                                    <ArrowUpRight className="w-6 h-6 text-[#C6A87C] opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>
            </div>
        </section>
    );
}