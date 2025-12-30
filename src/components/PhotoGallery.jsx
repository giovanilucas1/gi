import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const PhotoGallery = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const photos = [
        '09d356fa-9fc5-44e5-b295-c183e23aab41.jpg',
        '6cc32b34-9db2-4718-8bea-f18ced9262a9.jpg',
        '897e6023-cf51-4014-bff1-a10f225fb843.jpg',
        '8cc722ff-0d48-4066-96fe-04fc10fb0b2b.jpg',
        '8d9f8a91-46a0-40ce-b5c4-fb3c6fee2354.jpg',
        'b0d93003-aa78-4510-a067-7cded9e8afbc.jpg',
        'cc9b3189-df13-4f07-8a1c-146e33f1a240.jpg',
    ];

    return (
        <section ref={ref} className="py-24 px-6 bg-gradient-to-b from-deep-black to-gray-900">
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1 }}
                className="max-w-7xl mx-auto"
            >
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
                    Nossa História em Imagens
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative aspect-square overflow-hidden rounded-xl shadow-2xl"
                        >
                            <img
                                src={`/${photo}`}
                                alt={`Memória ${index + 1}`}
                                className="w-full h-full object-cover grayscale-hover cursor-pointer"
                                loading="lazy"
                            />

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-violet-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <p className="text-white font-inter text-sm">
                                    Momento {index + 1}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default PhotoGallery;
