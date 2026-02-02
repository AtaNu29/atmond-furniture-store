import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import axios from 'axios';
import { Mail, Lock, User, Loader2 } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.auth);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            dispatch(loginStart());
            const { data } = await axios.post('http://localhost:5000/api/auth/register', formData);
            dispatch(loginSuccess(data));
            navigate('/profile');
        } catch (err) {
            dispatch(loginFailure(err.response?.data?.message || 'Registration failed'));
        }
    };

    return (
        <div className="pt-40 pb-20 min-h-screen flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card w-full max-w-md p-10"
            >
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold mb-2">Join atmond.</h2>
                    <p className="text-muted">Start your journey towards gravity-defying living.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 pl-2">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full pl-12 pr-4 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent"
                                placeholder="Nina Williams"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 pl-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full pl-12 pr-4 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent"
                                placeholder="nina@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 pl-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                            <input
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full pl-12 pr-4 py-4 bg-white border border-primary/5 rounded-2xl focus:outline-none focus:border-accent"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : 'Create Account'}
                    </button>
                </form>

                <p className="text-center mt-8 text-muted">
                    Already have an account? <Link to="/login" className="text-accent font-medium hover:underline">Sign In</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
