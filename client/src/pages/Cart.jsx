import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { removeFromCart, addToCart } from '../../store/slices/cartSlice';

const Cart = () => {
    const { items } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = items.length > 0 ? 50 : 0;
    const total = subtotal + shipping;

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-bold mb-12">Shopping Bag</h1>

                {items.length === 0 ? (
                    <div className="text-center py-40 glass-card">
                        <ShoppingBag className="mx-auto mb-6 text-muted" size={64} />
                        <h2 className="text-2xl font-bold mb-4">Your bag is empty</h2>
                        <p className="text-muted mb-8">Looks like you haven't added any gravity-defying pieces yet.</p>
                        <Link to="/products" className="btn-primary">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            <AnimatePresence>
                                {items.map((item) => (
                                    <motion.div
                                        key={item._id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="glass-card p-6 flex items-center gap-6"
                                    >
                                        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-primary/5">
                                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold">{item.name}</h3>
                                            <p className="text-sm text-muted mb-4">{item.material}</p>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2 bg-primary/5 rounded-full px-4 py-2">
                                                    <button
                                                        onClick={() => {/* Implement decrease */ }}
                                                        className="text-primary hover:text-accent"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="font-medium px-2">{item.quantity}</span>
                                                    <button
                                                        onClick={() => dispatch(addToCart(item))}
                                                        className="text-primary hover:text-accent"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => dispatch(removeFromCart(item._id))}
                                                    className="text-red-500 hover:text-red-700 transition-colors"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-bold text-lg">${item.price * item.quantity}</p>
                                            <p className="text-sm text-muted">${item.price} each</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="glass-card p-8 sticky top-32">
                                <h3 className="text-2xl font-bold mb-8">Summary</h3>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-muted">
                                        <span>Subtotal</span>
                                        <span>${subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-muted">
                                        <span>Shipping</span>
                                        <span>${shipping}</span>
                                    </div>
                                    <div className="pt-4 border-t border-primary/5 flex justify-between font-bold text-xl">
                                        <span>Total</span>
                                        <span>${total}</span>
                                    </div>
                                </div>

                                <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2">
                                    Proceed to Checkout
                                    <ArrowRight size={20} />
                                </Link>

                                <p className="text-[10px] text-muted text-center mt-6 uppercase tracking-widest">
                                    Secure checkout with Stripe
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
