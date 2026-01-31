import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[15vw] leading-none font-display font-bold text-[#1a1a1a] select-none"
                >
                    ZERON
                </motion.h1>
                
                <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-white/10 text-zinc-500 text-sm">
                    <p>© {new Date().getFullYear()} Despacho Jurídico Zeron. Todos los derechos reservados.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos Legales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}