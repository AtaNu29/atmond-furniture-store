const Footer = () => {
    return (
        <footer className="py-20 bg-background border-t border-primary/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-bold tracking-tighter text-primary mb-6">
                            atmond<span className="text-accent">.</span>
                        </h2>
                        <p className="text-muted leading-relaxed">
                            Curating gravity-defying furniture for the modern minimalist. Elevate your space with our premium collection.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Shop</h4>
                        <ul className="space-y-4 text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Living Room</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Workspace</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Decor</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Newsletter</h4>
                        <p className="text-muted mb-6">Join our list for exclusive releases and design tips.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="email@example.com"
                                className="bg-white border border-primary/10 rounded-l-full px-6 py-3 w-full focus:outline-none focus:border-accent"
                            />
                            <button className="bg-primary text-white px-6 py-3 rounded-r-full hover:bg-primary/90 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-muted">© 2026 atmond.shop. All rights reserved.</p>
                    <div className="flex space-x-8 text-sm text-muted">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
