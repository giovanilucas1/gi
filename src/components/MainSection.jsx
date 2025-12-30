import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const MainSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 px-6 bg-deep-black">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 1 }}
                className="max-w-4xl mx-auto"
            >
                <div className="glass-effect rounded-2xl p-8 md:p-12 lg:p-16">
                    <p className="font-playfair text-2xl md:text-3xl lg:text-4xl leading-relaxed text-silver-300 text-center">
                        Fomos o <span className="text-gradient font-semibold">primeiro de tudo</span> um do outro.
                        O primeiro frio na barriga, a primeira descoberta, o primeiro plano real de futuro.
                    </p>

                    <div className="my-12 w-24 h-0.5 bg-gradient-to-r from-violet-500 to-silver-400 mx-auto"></div>

                    <p className="font-inter text-lg md:text-xl lg:text-2xl leading-relaxed text-silver-400 text-center">
                        No código da vida, você é a linha que faz tudo fazer sentido.
                        Quero que estas fotos lembrem <span className="text-violet-400 font-medium">quem somos</span> quando
                        o mundo lá fora silencia.
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default MainSection;
