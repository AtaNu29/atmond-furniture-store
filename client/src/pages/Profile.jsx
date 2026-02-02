import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Settings, LogOut } from 'lucide-react';
import { logout } from '../store/slices/authSlice';

const Profile = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (!user) return <Navigate to="/login" />;

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex flex-col md:flex-row gap-12">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 space-y-2">
                        <div className="glass-card p-6 mb-8 text-center">
                            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User size={40} className="text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">{user.name}</h3>
                            <p className="text-sm text-muted">{user.email}</p>
                        </div>

                        <button className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl bg-primary text-white shadow-gravity">
                            <Package size={20} />
                            <span className="font-medium">Order History</span>
                        </button>
                        <button className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl hover:bg-white transition-colors">
                            <Settings size={20} />
                            <span className="font-medium">Settings</span>
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl hover:bg-red-50 text-red-500 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-8">Order History</h2>
                        <div className="glass-card p-12 text-center text-muted">
                            <Package size={48} className="mx-auto mb-6 opacity-20" />
                            <p>You haven't placed any orders yet.</p>
                            <button
                                onClick={() => navigate('/products')}
                                className="mt-6 text-accent font-medium hover:underline"
                            >
                                Go Shop Furniture
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
