import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-24 bg-[#030303] text-white border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-display font-bold mb-8"
                        >
                            Contacto <span className="text-[#C6A87C]">Directo</span>
                        </motion.h2>
                        
                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Ubicación</h4>
                                    <p className="text-zinc-400">Puerta de Hierro, Pachuca de Soto</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Teléfono 24/7</h4>
                                    <p className="text-zinc-400">+52 712 103 0182</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-bold uppercase tracking-wider mb-1">Email</h4>
                                    <p className="text-zinc-400">contacto@despachozeron.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="w-full h-64 bg-zinc-900 grayscale invert contrast-125 brightness-75 rounded-none overflow-hidden border border-white/10">
                             <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747.174577823654!2d-98.7734!3d20.1165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDA2JzU5LjQiTiA5OMKwNDYnMjQuMiJX!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-[#0a0a0a] p-8 md:p-12 border border-white/5">
                        <h3 className="text-2xl font-display mb-6">Envíenos un mensaje</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-zinc-500">Nombre Completo</label>
                                <input
                                    {...register("name")}
                                    className={cn(
                                        "w-full bg-[#030303] border-b border-zinc-800 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors text-white rounded-none",
                                        errors.name && "border-red-500"
                                    )}
                                    placeholder="Su nombre"
                                />
                                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-zinc-500">Correo Electrónico</label>
                                <input
                                    {...register("email")}
                                    className={cn(
                                        "w-full bg-[#030303] border-b border-zinc-800 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors text-white rounded-none",
                                        errors.email && "border-red-500"
                                    )}
                                    placeholder="correo@ejemplo.com"
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-zinc-500">Mensaje</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className={cn(
                                        "w-full bg-[#030303] border-b border-zinc-800 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors resize-none text-white rounded-none",
                                        errors.message && "border-red-500"
                                    )}
                                    placeholder="Describa su situación legal..."
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                            </div>

                            <Button 
                                type="submit" 
                                className="w-full bg-white text-black hover:bg-[#C6A87C] hover:text-black rounded-none uppercase tracking-widest py-6"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}