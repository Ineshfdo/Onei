import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Globe, Menu, X } from 'lucide-react';

const AdminHeader = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.dispatchEvent(new Event('authChange'));
        navigate('/');
    };

    const navItems = ['Dashboard', 'Products', 'Orders', 'Customers', 'Users'];

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[70px] sm:h-[80px] flex items-center justify-between">
                <div className="flex items-center gap-4 sm:gap-12">
                    {/* Hamburger Mobile Menu Button */}
                    <button 
                        className="lg:hidden p-2 text-gray-600 hover:text-black transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <Link to="/admin/dashboard" className="text-xl sm:text-2xl font-normal tracking-tighter text-[#111] uppercase flex items-center gap-px Outfit">
                        <span className="text-blue-600">ADMIN</span>PANEL
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navItems.map((item) => {
                            const routePath = item === 'Dashboard' ? '/admin/dashboard' : `/admin/${item.toLowerCase()}`;
                            const isActive = location.pathname.startsWith(routePath) && (item !== 'Dashboard' || location.pathname === '/admin/dashboard');
                            
                            return (
                                <Link 
                                    key={item} 
                                    to={routePath}
                                    className={`text-[14px] font-normal py-2 border-b-2 tracking-tight transition-colors ${isActive ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                                >
                                    {item}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex items-center gap-3 sm:gap-6">
                    <div className="hidden sm:flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-normal text-xs">
                            {user?.name?.charAt(0) || 'A'}
                        </div>
                        <span className="text-sm font-normal text-gray-700">{user?.name?.split(' ')[0] || 'Admin'}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-gray-400 font-normal text-[13px] uppercase tracking-wide hover:text-red-500 transition-colors p-2 sm:p-0"
                            title="Log Out"
                        >
                            <LogOut size={18} className="sm:w-4 sm:h-4" />
                            <span className="hidden sm:inline">Log Out</span>
                        </button>

                        <Link 
                            to="/" 
                            className="bg-[#0070f3] text-white px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg text-[13px] font-normal shadow-md flex items-center gap-2 whitespace-nowrap hover:bg-blue-600 transition-all"
                            title="Go to Website"
                        >
                            <Globe size={16} />
                            <span className="hidden sm:inline">Go to Website</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-[70px] sm:top-[80px] left-0 w-full bg-white border-b border-gray-100 shadow-lg z-40">
                    <nav className="flex flex-col p-4 space-y-2">
                        {navItems.map((item) => {
                            const routePath = item === 'Dashboard' ? '/admin/dashboard' : `/admin/${item.toLowerCase()}`;
                            const isActive = location.pathname.startsWith(routePath) && (item !== 'Dashboard' || location.pathname === '/admin/dashboard');

                            return (
                                <Link 
                                    key={item} 
                                    to={routePath}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                                        isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                                >
                                    {item}
                                </Link>
                            );
                        })}
                        <div className="border-t border-gray-100 mt-2 pt-2 px-4 flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium text-xs">
                                {user?.name?.charAt(0) || 'A'}
                            </div>
                            <span className="text-sm font-medium text-gray-700">{user?.name || 'Admin'}</span>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default AdminHeader;
