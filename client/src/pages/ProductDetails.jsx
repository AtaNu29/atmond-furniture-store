import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, Star } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="pt-40 text-center">Loading...</div>;
    if (!product) return <div className="pt-40 text-center">Product not found.</div>;

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Image Gallery */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card aspect-[4/5] overflow-hidden sticky top-32"
                        >
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-10">
                        <div>
                            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
                                <span>Shop</span> <ChevronRight size={14} />
                                <span>{product.category}</span> <ChevronRight size={14} />
                                <span className="text-primary font-medium">{product.name}</span>
                            </nav>

                            <h1 className="text-5xl font-bold mb-4">{product.name}</h1>
                            <div className="flex items-center gap-6 mb-8">
                                <p className="text-3xl font-medium text-accent">${product.price}</p>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star size={18} fill="currentColor" />
                                    <span className="text-primary font-bold">4.9</span>
                                    <span className="text-muted">(124 reviews)</span>
                                </div>
                            </div>
                            <p className="text-xl text-muted leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Material</h4>
                                    <p className="text-muted">{product.material}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Dimensions</h4>
                                    <p className="text-muted">
                                        {product.dimensions.width}w x {product.dimensions.height}h x {product.dimensions.depth}d {product.dimensions.unit}
                                    </p>
                                </div>
                            </div>

                            <div className="pt-8 flex gap-6">
                                <button
                                    onClick={() => dispatch(addToCart(product))}
                                    className="btn-primary flex-1 flex items-center justify-center gap-3 py-5"
                                >
                                    <ShoppingBag size={20} />
                                    Add to Bag
                                </button>
                                <button className="btn-secondary px-8">
                                    ♥
                                </button>
                            </div>
                        </div>

                        <div className="glass-card p-6 border-l-4 border-l-accent">
                            <p className="text-sm font-medium">Limited Production: Only {product.stock} pieces remaining in stock.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
