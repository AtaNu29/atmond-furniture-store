import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/common/ProductCard';
import { Search, Filter, X } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`http://localhost:5000/api/products?category=${category}&search=${search}`);
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [category, search]);

    const categories = ['all', 'Living Room', 'Workspace', 'Essentials', 'Decor'];

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Collection</h1>
                    <p className="text-muted">Explore our curated selection of gravity-defying furniture.</p>
                </div>

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row gap-6 mb-12">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent shadow-sm"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-6 py-4 bg-white border border-primary/5 rounded-2xl hover:bg-primary hover:text-white transition-all shadow-sm"
                        >
                            <Filter size={20} />
                            <span>Filters</span>
                        </button>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="px-6 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none shadow-sm"
                        >
                            {categories.map(c => (
                                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Products Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-40">
                        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {products.length > 0 ? (
                            products.map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20">
                                <p className="text-xl text-muted">No products found for this criteria.</p>
                                <button
                                    onClick={() => { setCategory('all'); setSearch(''); }}
                                    className="mt-4 text-accent font-medium hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
