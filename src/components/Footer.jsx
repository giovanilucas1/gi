import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="py-16 px-6 bg-deep-black border-t border-violet-500/20">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    className="flex items-center justify-center gap-3 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <motion.span
                        className="text-3xl"
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        ❤️
                    </motion.span>

                    <p className="font-playfair text-2xl md:text-3xl text-gradient">
                        Com amor, Giovani.
                    </p>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="font-inter text-sm text-silver-500 mt-8"
                >
                    30 de Dezembro de 2025
                </motion.p>
            </div>
        </footer>
    );
};

export default Footer;
