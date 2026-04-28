import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import AdminHeader from '../../components/AdminHeader';

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const AdminEditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const resolveImageSrc = (imagePath) => {
        if (!imagePath) return null;
        if (imagePath.startsWith('blob:')) return imagePath;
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
    
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        subcategory: '',
        price: '',
        ram: '',
        storage: '',
        description: ''
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setFetching(true);
                const res = await api.get(`/products/${id}`);
                if (res.data.success) {
                    const prod = res.data.data;
                    setFormData({
                        name: prod.name || '',
                        category: prod.category || '',
                        subcategory: prod.subcategory || '',
                        price: prod.price || '',
                        ram: prod.ram || '',
                        storage: prod.storage || '',
                        description: prod.description || ''
                    });
                    if (prod.image) {
                        setPreviewUrl(resolveImageSrc(prod.image));
                    }
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
                toast.error("Failed to fetch product data");
                navigate('/admin/products');
            } finally {
                setFetching(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });
            
            if (selectedImage) {
                data.append('image', selectedImage);
            }

            const res = await api.put(`/admin/products/update/${id}`, data);

            if (res.data.success) {
                toast.success("Product updated successfully");
                navigate('/admin/products');
            }
        } catch (error) {
            console.error("Failed to update product:", error);
            toast.error(error.response?.data?.message || "Failed to update product");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center text-gray-500">Loading product data...</div>;
    }

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />
            {/* Header Content */}
            <div className="max-w-[1000px] mx-auto pt-6 sm:pt-12 px-4 sm:px-6">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Edit Product</h1>
                        <p className="text-gray-500 text-sm">Update product information</p>
                    </div>
                    <Link 
                        to="/admin/products" 
                        className="bg-[#1f1f1f] text-white px-6 py-3 rounded text-[11px] font-normal uppercase tracking-widest hover:bg-black transition-colors"
                    >
                        Back To Products
                    </Link>
                </div>

                <div className="bg-white rounded-[16px] border border-gray-100 p-6 sm:p-10 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                        {/* Name and Category */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Product Name <span className="text-red-500">*</span></label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Category <span className="text-red-500">*</span></label>
                                <input 
                                    type="text" 
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Subcategory and Price */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Subcategory</label>
                                <input 
                                    type="text" 
                                    name="subcategory"
                                    value={formData.subcategory}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Price <span className="text-red-500">*</span></label>
                                <input 
                                    type="number" 
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    required
                                    step="0.01"
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* RAM and Storage */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">RAM</label>
                                <input 
                                    type="text" 
                                    name="ram"
                                    value={formData.ram}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Storage</label>
                                <input 
                                    type="text" 
                                    name="storage"
                                    value={formData.storage}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Upload Image */}
                        <div>
                            <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Upload New Image</label>
                            <label className="border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 flex flex-col items-center justify-center py-10 cursor-pointer hover:bg-gray-100 transition-colors group">
                                {previewUrl && (
                                    <div className="mb-6 w-32 h-32 rounded-lg border border-gray-200 bg-white p-2">
                                        <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <span className="text-xs text-gray-400 mb-4 group-hover:text-gray-500">Drag and drop or click to upload a new product image</span>
                                <span className="bg-blue-50 text-blue-600 border border-blue-100 px-6 py-2.5 rounded text-[11px] font-bold uppercase tracking-wide">
                                    Choose Product Image
                                </span>
                                <span className="text-[10px] text-gray-400 mt-4">Supported formats: JPG, PNG, WEBP, GIF (Max 5MB)</span>
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Description</label>
                            <textarea 
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="5"
                                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 sm:gap-4 pt-6 mt-6 border-t border-gray-100">
                            <Link 
                                to="/admin/products"
                                className="w-full sm:w-auto px-6 py-3 text-center text-[12px] font-bold text-gray-500 uppercase tracking-wide hover:text-[#111] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full sm:w-auto bg-[#116dff] text-white px-8 py-3 rounded text-[12px] font-bold uppercase tracking-wide hover:bg-blue-600 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Updating...' : 'Update Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminEditProduct;
