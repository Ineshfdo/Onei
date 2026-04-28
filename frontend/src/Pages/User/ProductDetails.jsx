import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import api from '../../lib/axios';
import { ChevronLeft, Minus, Plus, Shield, ShoppingCart, Star, Cpu, HardDrive } from 'lucide-react';
import toast from 'react-hot-toast';

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState('Black');
    const [warranty, setWarranty] = useState('1 Year Company Warranty');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                if (res.data.success) {
                    setProduct(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching product:", error);
                toast.error("Could not load product details");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const resolveImageSrc = (imagePath) => {
        if (!imagePath) return 'https://via.placeholder.com/600x600?text=No+Image';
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

    const addToCart = () => {
        const user = localStorage.getItem('user');
        if (!user) {
            toast.error("Please login to add products to your cart!", { id: 'auth-error' });
            navigate('/login');
            return;
        }

        const cartItem = {
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity,
            selectedColor,
            warranty
        };

        // Simple local storage cart management
        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItemIndex = existingCart.findIndex(item => 
            item.id === cartItem.id && item.selectedColor === cartItem.selectedColor
        );

        if (existingItemIndex > -1) {
            existingCart[existingItemIndex].quantity += quantity;
        } else {
            existingCart.push(cartItem);
        }

        localStorage.setItem('cart', JSON.stringify(existingCart));
        toast.success(`${product.name} added to cart!`);
        
        // Dispatch custom event for Header to update cart count
        window.dispatchEvent(new Event('cartUpdated'));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-pulse text-xl font-medium text-gray-500">Loading your Product</div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
                <div className="text-2xl font-bold text-gray-800">Product Not Found</div>
                <button onClick={() => navigate('/')} className="px-6 py-2 bg-black text-white rounded-full">Explore Other Products</button>
            </div>
        );
    }

    const imageSrc = resolveImageSrc(product.image);

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Header />
            
            <main className="flex-grow py-8 md:py-16 px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row">
                        
                        {/* Image Section */}
                        <div className="w-full md:w-1/2 bg-[#efefef] p-8 md:p-16 flex items-center justify-center">
                            <img 
                                src={imageSrc} 
                                alt={product.name} 
                                className="max-w-full max-h-[500px] object-contain mix-blend-multiply hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Details Section */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 border-l border-gray-50">
                            <div className="mb-6">
                                <span className="text-[10px] md:text-sm font-semibold tracking-widest text-[#4285f4] uppercase bg-[#e8f0fe] px-3 py-1.5 rounded-lg">
                                    {product.subcategory || product.category || 'EXCLUSIVES'}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-extrabold text-[#111] mb-6 tracking-tight leading-tight uppercase Outfit">
                                {product.name}
                            </h1>

                            <div className="flex gap-3 mb-8">
                                {product.ram && (
                                    <div className="flex items-center gap-2 px-4 py-2 bg-[#f3f4f6] rounded-xl text-xs font-semibold text-gray-600 border border-transparent hover:border-gray-200 transition-all">
                                        <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center shadow-sm">
                                            <Cpu size={12} className="text-blue-500" />
                                        </div>
                                        {product.ram} RAM
                                    </div>
                                )}
                                {product.storage && (
                                    <div className="flex items-center gap-2 px-4 py-2 bg-[#f3f4f6] rounded-xl text-xs font-semibold text-gray-600 border border-transparent hover:border-gray-200 transition-all">
                                        <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center shadow-sm">
                                            <HardDrive size={12} className="text-indigo-500" />
                                        </div>
                                        {product.storage} STORAGE
                                    </div>
                                )}
                            </div>

                            <div className="mb-10">
                                <span className="text-2xl font-medium text-gray-400 mr-2">LKR</span>
                                <span className="text-4xl md:text-5xl font-black text-[#111]">
                                    {Number(product.price).toLocaleString()}
                                </span>
                            </div>

                            <div className="space-y-8 mb-10">
                                {/* Quantity */}
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Quantity</label>
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                                            <button 
                                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                                className="p-3 hover:bg-gray-50 transition-colors border-r border-gray-200 text-gray-400 hover:text-black"
                                            >
                                                <Minus size={18} />
                                            </button>
                                            <span className="px-6 py-2 text-lg font-bold min-w-[60px] text-center">{quantity}</span>
                                            <button 
                                                onClick={() => setQuantity(q => q + 1)}
                                                className="p-3 hover:bg-gray-50 transition-colors border-l border-gray-200 text-gray-400 hover:text-black"
                                            >
                                                <Plus size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Color Picker */}
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Color</label>
                                    <div className="flex gap-3 flex-wrap">
                                        {['Black', 'Blue', 'Red', 'Green'].map(color => (
                                            <button
                                                key={color}
                                                onClick={() => setSelectedColor(color)}
                                                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all border ${
                                                    selectedColor === color 
                                                    ? 'bg-black text-white border-black shadow-sm' 
                                                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                                                }`}
                                            >
                                                {color}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Warranty */}
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Warranty Plan </label>
                                    <select 
                                        value={warranty}
                                        onChange={(e) => setWarranty(e.target.value)}
                                        className="w-full p-4 bg-[#f8f9fa] border border-gray-200 rounded-xl font-semibold text-gray-700 focus:ring-2 focus:ring-[#4285f4] outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option>1 Year Company Warranty</option>
                                        <option>2 Year Company Warranty</option>
                                        <option>3 Year Company Warranty</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button 
                                    onClick={addToCart}
                                    className="flex-grow flex items-center justify-center gap-3 bg-[#4285f4] hover:bg-[#3367d6] text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 active:scale-95 transition-all"
                                >
                                    <ShoppingCart size={24} />
                                    Add To Cart
                                </button>
                                <button 
                                    onClick={() => navigate(-1)}
                                    className="px-8 py-5 border border-gray-200 text-gray-400 font-bold rounded-2xl hover:bg-gray-50 hover:text-gray-600 transition-all active:scale-95"
                                >
                                    Back
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Overview Section */}
                    <div className="mt-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-[#e8f0fe] text-[#4285f4] rounded-xl flex items-center justify-center">
                                <Shield size={22} />
                            </div>
                            <h2 className="text-2xl font-bold text-[#111]">Product Overview</h2>
                        </div>
                        <p className="text-gray-500 leading-relaxed text-lg whitespace-pre-wrap">
                            {product.description || "No overview available for this product yet. Experience the power of the latest flagship technology with high-performance specs and sleek design."}
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-gray-50">
                            {[
                                { icon: Star, title: "Premium Quality", desc: "Hand-picked flagship hardware" },
                                { icon: Shield, title: "Secure Checkout", desc: "100% encrypted transactions" },
                                { icon: ShoppingCart, title: "Swift Shipping", desc: "Worldwide delivery ready" }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                                    <div className="w-12 h-12 bg-[#f3f4f6] rounded-xl flex items-center justify-center shrink-0">
                                        <item.icon size={20} className="text-[#111]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#111]">{item.title}</h4>
                                        <p className="text-sm text-gray-400">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetails;
