import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import AdminHeader from '../../components/AdminHeader';

// AdminAddProduct is the function that add a new product.
const AdminAddProduct = () => {
    // Using the UseNavigate react hook we can navigate through the pages
    const navigate = useNavigate();
    // Create a boolean called loading and set to state to false using the useSate using the UseState we can store or update the data. Using the setLoading we can update the loading boolean.
    const [loading, setLoading] = useState(false);

    const [selectedImage, setSelectedImage] = useState(null);

    const [previewUrl, setPreviewUrl] = useState(null);
    
     
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        subcategory: '',
        price: '',
        ram: '',
        storage: '',
        description: ''
    });

    // When user update the values form data object also update using the setForm data 
    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // When user update the image using the setSelectedImage we can update the SelectedImage state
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

            const res = await api.post('/admin/products/add', data);

            if (res.data.success) {
                toast.success("Product created successfully");
                navigate('/admin/products');
            }
        } catch (error) {
            console.error("Failed to default product:", error);
            toast.error(error.response?.data?.message || "Failed to create product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />
            {/* Header Content */}
            <div className="max-w-[1000px] mx-auto pt-6 sm:pt-12 px-4 sm:px-6">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Add New Product</h1>
                        <p className="text-gray-500 text-[13px]">Create a new product listing in your catalog</p>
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
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">RAM <span className="text-gray-300 normal-case tracking-normal ml-1">(Optional)</span></label>
                                <input 
                                    type="text" 
                                    name="ram"
                                    value={formData.ram}
                                    onChange={handleInputChange}
                                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Storage <span className="text-gray-300 normal-case tracking-normal ml-1">(Optional)</span></label>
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
                            <label className="block text-[10px] font-normal text-gray-400 uppercase tracking-widest mb-2">Upload Product Image</label>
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
                                className="w-full sm:w-auto text-center px-6 py-3 text-[12px] font-bold text-gray-500 uppercase tracking-wide hover:text-[#111] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full sm:w-auto bg-[#0070f3] text-white px-8 py-3 rounded text-[12px] font-normal uppercase tracking-wide shadow-sm disabled:opacity-50"
                            >
                                {loading ? 'Creating...' : 'Create Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminAddProduct;
