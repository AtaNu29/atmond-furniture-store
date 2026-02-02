import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group"
        >
            <div className="glass-card overflow-hidden mb-4 relative aspect-[4/5]">
                <img
                    src={product.images[0] || 'https://via.placeholder.com/400x500'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Hover Actions */}
                <div className="absolute inset-x-0 bottom-6 flex justify-center space-x-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20">
                    <button
                        onClick={() => dispatch(addToCart(product))}
                        className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-gravity hover:bg-accent hover:text-white transition-colors"
                    >
                        <ShoppingCart size={20} />
                    </button>
                    <Link
                        to={`/product/${product._id}`}
                        className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-gravity hover:bg-accent hover:text-white transition-colors"
                    >
                        <Eye size={20} />
                    </Link>
                </div>

                {/* Badge */}
                {product.isFeatured && (
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Featured
                    </span>
                )}
            </div>

            <div className="px-2">
                <p className="text-xs text-muted uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="text-lg font-bold mb-1 group-hover:text-accent transition-colors">{product.name}</h3>
                <p className="text-primary font-medium">${product.price}</p>
            </div>
        </motion.div>
    );
};

export default ProductCard;
