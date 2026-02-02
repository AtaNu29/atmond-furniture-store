import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-subtle-float" />
                <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-primary/[0.02] rounded-full blur-3xl animate-float" />
            </div>

            <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center justify-between">
                {/* Text Content */}
                <div className="w-full md:w-1/2 text-center md:text-left z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider uppercase text-accent bg-accent/10 rounded-full">
                            New Collection 2026
                        </span>
                        <h1 className="text-6xl md:text-8xl font-bold leading-[1.1] mb-8 text-primary">
                            Defy <span className="text-accent">Gravity</span> <br />
                            in Comfort.
                        </h1>
                        <p className="text-xl text-muted max-w-lg mb-12 leading-relaxed">
                            Experience the weightless elegance of our latest furniture collection.
                            Designed for the modern home where luxury meets minimalist aesthetics.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
                            <Link to="/products" className="btn-primary flex items-center group">
                                Shop Collection
                                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                            </Link>
                            <Link to="/about" className="btn-secondary group">
                                The Story
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Floating Image */}
                <div className="w-full md:w-1/2 mt-20 md:mt-0 relative flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative"
                    >
                        <motion.div
                            animate={{
                                y: [0, -25, 0],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-10"
                        >
                            <img
                                src="/hero-furniture.png"
                                alt="Floating Luxury Furniture"
                                className="w-full max-w-[600px] drop-shadow-[0_50px_50px_rgba(0,0,0,0.1)]"
                            />
                        </motion.div>

                        {/* Soft Shadow below */}
                        <motion.div
                            animate={{
                                scale: [1, 0.8, 1],
                                opacity: [0.15, 0.05, 0.15],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black rounded-[100%] blur-2xl"
                        />
                    </motion.div>

                    {/* Floating Accents */}
                    <div className="absolute inset-0 -z-10">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -40, 0],
                                    x: [0, i % 2 === 0 ? 20 : -20, 0],
                                    rotate: [0, 10, 0],
                                }}
                                transition={{
                                    duration: i * 3 + 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: i * 0.5,
                                }}
                                className={`absolute w-12 h-12 glass-card rounded-xl border border-white/40
                  ${i === 1 ? 'top-1/4 right-0' : i === 2 ? 'bottom-1/4 left-10' : 'top-10 left-1/4'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
