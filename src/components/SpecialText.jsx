import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const SpecialText = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 px-6 bg-gray-900">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 1 }}
                className="max-w-4xl mx-auto"
            >
                <div className="glass-effect rounded-2xl p-8 md:p-12 lg:p-16 border-2 border-violet-500/20">
                    <div className="text-center mb-8">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            className="inline-block text-6xl mb-4"
                        >
                            💜
                        </motion.div>
                    </div>

                    <p className="font-playfair text-2xl md:text-3xl lg:text-4xl leading-relaxed text-silver-300 text-center mb-8">
                        Gosto da sua companhia, do seu jeito e de quem você me incentiva a ser.
                    </p>

                    <div className="my-8 w-24 h-0.5 bg-gradient-to-r from-violet-500 to-silver-400 mx-auto"></div>

                    <p className="font-inter text-lg md:text-xl lg:text-2xl leading-relaxed text-silver-400 text-center">
                        Nada do que vivemos foi em vão; cada momento foi uma{' '}
                        <span className="text-gradient font-semibold">base para o que somos hoje</span>.
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default SpecialText;
