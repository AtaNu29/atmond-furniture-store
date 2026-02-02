import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, CreditCard, Truck, MapPin } from 'lucide-react';

const Checkout = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const steps = [
        { id: 1, name: 'Shipping', icon: MapPin },
        { id: 2, name: 'Payment', icon: CreditCard },
        { id: 3, name: 'Confirmation', icon: CheckCircle2 },
    ];

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
    };

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Progress Bar */}
                <div className="flex justify-between mb-16 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary/5 -z-10 -translate-y-1/2" />
                    {steps.map((s) => (
                        <div key={s.id} className="flex flex-col items-center">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${step >= s.id ? 'bg-primary text-white scale-110 shadow-gravity' : 'bg-white text-muted border border-primary/5'
                                }`}>
                                <s.icon size={20} />
                            </div>
                            <span className={`mt-4 text-sm font-medium ${step >= s.id ? 'text-primary' : 'text-muted'}`}>
                                {s.name}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="glass-card p-10">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <h2 className="text-3xl font-bold">Shipping Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium pl-2">First Name</label>
                                        <input type="text" className="w-full px-6 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent" placeholder="Jane" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium pl-2">Last Name</label>
                                        <input type="text" className="w-full px-6 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent" placeholder="Doe" />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-sm font-medium pl-2">Address</label>
                                        <input type="text" className="w-full px-6 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent" placeholder="123 Gravity Lane" />
                                    </div>
                                </div>
                                <button onClick={handleNext} className="btn-primary w-full">Continue to Payment</button>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <h2 className="text-3xl font-bold">Secure Payment</h2>
                                <div className="p-8 border-2 border-accent/20 bg-accent/5 rounded-3xl flex items-center gap-6">
                                    <CreditCard className="text-accent" size={32} />
                                    <div>
                                        <p className="font-bold">Stripe Secure Checkout</p>
                                        <p className="text-sm text-muted">All transactions are encrypted and secure.</p>
                                    </div>
                                </div>
                                {/* Stripe Placeholder */}
                                <div className="h-40 bg-white border-2 border-dashed border-primary/10 rounded-3xl flex items-center justify-center">
                                    <p className="text-muted italic">Stripe Element Mounts Here</p>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                                    <button onClick={handleNext} className="btn-primary flex-1">Pay Now</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-10"
                            >
                                <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-gravity">
                                    <CheckCircle2 size={48} />
                                </div>
                                <h2 className="text-4xl font-bold mb-4">Order Confirmed!</h2>
                                <p className="text-muted mb-12">Thank you for your purchase. Your gravity-defying furniture is being prepared for shipment.</p>
                                <Link to="/products" className="btn-primary">Continue Shopping</Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
