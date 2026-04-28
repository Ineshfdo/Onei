import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import { PlusCircle } from 'lucide-react';
import AdminHeader from '../../components/AdminHeader';

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const AdminProducts = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const resolveImageSrc = (imagePath) => {
        if (!imagePath) return 'https://via.placeholder.com/150';
        if (imagePath.startsWith('http')) return imagePath;
        if (imagePath.startsWith('/uploads')) return `http://localhost:5000${imagePath}`;
        
        // The database path might be "images/8.jpg", extract just the filename
        const filename = imagePath.split('/').pop();
        
        for (const path in localImages) {
            if (path.endsWith(`/${filename}`)) {
                return localImages[path].default;
            }
        }
        
        return `/${imagePath}`;
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await api.get('/products');
            if (res.data.success) {
                setProducts(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch products:", error);
            toast.error("Failed to fetch products");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            const res = await api.delete(`/admin/products/delete/${id}`);
            if (res.data.success) {
                toast.success("Product deleted successfully");
                setProducts(products.filter(p => p.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete product:", error);
            toast.error(error.response?.data?.message || "Failed to delete product");
        }
    };



    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-10">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Products</h1>
                        <p className="text-gray-500 text-[13px]">Manage your product catalog</p>
                    </div>
                    <Link 
                        to="/admin/products/add" 
                        className="bg-[#0070f3] text-white px-5 py-2.5 rounded-lg text-[13px] font-normal flex items-center gap-2 shadow-sm"
                    >
                        <PlusCircle size={16} /> Add New Product
                    </Link>
                </div>
                <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white text-[10px] font-normal text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="px-8 py-5">Image</th>
                                    <th className="px-8 py-5">Name</th>
                                    <th className="px-8 py-5">Category</th>
                                    <th className="px-8 py-5">Subcategory</th>
                                    <th className="px-8 py-5">Price</th>
                                    <th className="px-8 py-5">Description</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="px-8 py-10 text-center text-gray-400">Loading products...</td>
                                    </tr>
                                ) : products.length > 0 ? (
                                    products.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-8 py-5">
                                                <div className="w-12 h-12 bg-gray-50 p-2 rounded-lg border border-gray-100 flex items-center justify-center">
                                                    <img 
                                                        src={resolveImageSrc(item.image)} 
                                                        alt={item.name} 
                                                        className="max-w-full max-h-full object-contain"
                                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }}
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 font-normal text-[#111]">{item.name}</td>
                                            <td className="px-8 py-5 text-gray-500">{item.category}</td>
                                            <td className="px-8 py-5 text-gray-500">{item.subcategory}</td>
                                            <td className="px-8 py-5 font-normal text-[#111] whitespace-nowrap">LKR {parseFloat(item.price).toLocaleString()}</td>
                                            <td className="px-8 py-5 text-gray-500 text-sm max-w-xs truncate">{item.description}</td>
                                            <td className="px-8 py-5 text-right whitespace-nowrap">
                                                <Link 
                                                    to={`/admin/products/edit/${item.id}`}
                                                    className="bg-[#1f1f1f] text-white px-5 py-2 rounded text-[11px] font-normal uppercase tracking-wide hover:bg-black mr-3 transition-colors inline-block"
                                                >
                                                    Edit
                                                </Link>
                                                <button 
                                                    onClick={() => handleDelete(item.id)}
                                                    className="bg-red-500 text-white px-5 py-2 rounded text-[11px] font-normal uppercase tracking-wide hover:bg-red-600 transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="px-8 py-10 text-center text-gray-400">No products found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminProducts;
