import Hero from '../components/home/Hero';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="overflow-hidden">
            <Hero />

            {/* Featured Categories */}
            <section className="py-24 container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
                    <div>
                        <span className="text-accent font-semibold tracking-widest uppercase text-sm mb-4 block">Categories</span>
                        <h2 className="text-4xl md:text-5xl font-bold">Curated Styles.</h2>
                    </div>
                    <p className="text-muted max-w-sm mt-6 md:mt-0">
                        From minimalist workspaces to cozy living areas, find pieces that speak your language.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {['Living Room', 'Workspace', 'Essentials'].map((cat, i) => (
                        <motion.div
                            key={cat}
                            whileHover={{ y: -10 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative h-[500px] rounded-3xl overflow-hidden glass-card cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-10" />
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-500" />
                            <div className="absolute bottom-10 left-10 z-20">
                                <h3 className="text-3xl font-bold text-white mb-2">{cat}</h3>
                                <p className="text-white/70 font-medium">Explore Collection &rarr;</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* New Arrivals Slider (Placeholder for now) */}
            <section className="py-24 bg-primary text-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">New Arrivals</h2>
                        <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
                    </div>

                    <div className="flex flex-col items-center justify-center py-20 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm">
                        <p className="text-white/50 mb-8">Coming soon: Hand-crafted weightless furniture</p>
                        <button className="btn-secondary !bg-white !text-primary border-none">Notify Me</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
