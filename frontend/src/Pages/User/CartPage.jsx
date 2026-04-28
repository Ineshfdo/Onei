import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const CartPage = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);

    const loadCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(cart);
    };

    const handleAuthChange = () => {
        const user = localStorage.getItem('user');
        if (!user) {
            navigate('/');
        }
    };

    useEffect(() => {
        const user = localStorage.getItem('user');
        if (!user) {
            toast.error("Please login to access your shopping bag!", { id: 'auth-error' });
            navigate('/login');
            return;
        }
        loadCart();
        window.addEventListener('cartUpdated', loadCart);
        window.addEventListener('authChange', handleAuthChange);
        return () => {
            window.removeEventListener('cartUpdated', loadCart);
            window.removeEventListener('authChange', handleAuthChange);
        };
    }, []);

    useEffect(() => {
        const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setTotal(subtotal);
    }, [cartItems]);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('payment') === 'cancel') {
            toast.error('Payment was canceled. You can try again when you are ready.', { duration: 5000 });
            window.history.replaceState(null, '', window.location.pathname);
        }
    }, []);

    const updateQuantity = (id, color, delta) => {
        const updatedCart = cartItems.map(item => {
            if (item.id === id && item.selectedColor === color) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        });
        saveCart(updatedCart);
    };

    const removeItem = (id, color) => {
        const updatedCart = cartItems.filter(item => !(item.id === id && item.selectedColor === color));
        saveCart(updatedCart);
        toast.success("Item removed from cart");
    };

    const saveCart = (newCart) => {
        localStorage.setItem('cart', JSON.stringify(newCart));
        setCartItems(newCart);
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const resolveImageSrc = (imagePath) => {
        if (!imagePath) return 'https://via.placeholder.com/300x400?text=No+Image';
        if (imagePath.startsWith('http')) return imagePath;
        if (imagePath.startsWith('/uploads')) return `http://localhost:5000${imagePath}`;

        const filename = imagePath.split('/').pop();
        for (const path in localImages) {
            if (path.endsWith(`/${filename}`)) {
                return localImages[path].default;
            }
        }
        return `/${imagePath}`;
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />
                <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-8 border border-gray-100">
                        <ShoppingBag size={48} className="text-gray-200" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4 Outfit tracking-tight">Your cart is empty</h2>
                    <p className="text-gray-400 font-medium mb-10 max-w-sm">Looks like you haven't added any flagship gear yet. Start exploring our latest collections.</p>
                    <button 
                        onClick={() => navigate('/')}
                        className="px-10 py-4 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200"
                    >
                        Go to Shop
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Header />
            
            <main className="flex-grow py-12 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-[#111] mb-12 Outfit tracking-tighter">Your Shopping Bag</h1>
                    
                    <div className="flex flex-col lg:flex-row gap-10">
                        {/* Cart Items List */}
                        <div className="flex-grow space-y-4">
                            {cartItems.map((item, index) => (
                                <div key={`${item.id}-${item.selectedColor}`} className="bg-white rounded-3xl p-5 md:p-6 shadow-sm border border-gray-100 flex items-center gap-6 animate-in slide-in-from-bottom duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                                    <div className="w-24 h-24 bg-gray-50 rounded-2xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-50 p-2">
                                        <img src={resolveImageSrc(item.image)} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                    </div>
                                    
                                    <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div>
                                            <h3 className="font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.selectedColor}</span>
                                                <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.warranty}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center bg-gray-50 rounded-xl border border-gray-100 p-0.5">
                                                <button onClick={() => updateQuantity(item.id, item.selectedColor, -1)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"><Minus size={14} /></button>
                                                <span className="w-8 text-center font-bold text-sm tracking-tight">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.selectedColor, 1)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"><Plus size={14} /></button>
                                            </div>
                                            
                                            <div className="text-right min-w-[120px]">
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Price</p>
                                                <p className="font-extrabold text-gray-900">LKR {(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                            
                                            <button 
                                                onClick={() => removeItem(item.id, item.selectedColor)}
                                                className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all active:scale-90"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Order Summary Sidebar */}
                        <div className="w-full lg:w-[380px] shrink-0">
                            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 sticky top-24">
                                <h2 className="text-2xl font-bold text-gray-900 mb-8 tracking-tight">Summary</h2>
                                
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Subtotal</span>
                                        <span className="text-gray-900 font-bold">LKR {total.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400 font-medium text-sm">
                                        <span>Estimated Tax</span>
                                        <span className="text-gray-900">LKR 0.00</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400 font-medium text-sm pb-6 border-b border-gray-50">
                                        <span>Shipping</span>
                                        <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">Calculated at Checkout</span>
                                    </div>
                                    <div className="flex justify-between pt-4">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-black text-gray-900">LKR {total.toLocaleString()}</span>
                                    </div>
                                </div>
                                
                                <button 
                                    onClick={() => navigate('/checkout')}
                                    className="w-full py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 active:scale-95 group"
                                >
                                    Proceed to Checkout
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                
                                <div className="mt-8 pt-8 border-t border-gray-50 flex items-center gap-3 text-gray-400">
                                    <ShieldCheck size={20} className="text-blue-500" />
                                    <span className="text-xs font-medium">100% Encrypted & Secure Checkout</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            
            <Footer />
        </div>
    );
};

export default CartPage;
