import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import AdminHeader from '../../components/AdminHeader';

const AdminOrders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) setUser(JSON.parse(userData));
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await api.get('/admin/orders');
            if (res.data.success) {
                setOrders(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch orders:", error);
            toast.error("Failed to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = async (id) => {
        if (!window.confirm("Are you sure you want to accept this order?")) return;
        try {
            const res = await api.post(`/admin/orders/accept/${id}`);
            if (res.data.success) {
                toast.success("Order accepted!");
                setOrders(orders.filter(o => o.id !== id));
            }
        } catch (error) {
            console.error("Failed to accept order:", error);
            toast.error(error.response?.data?.message || "Failed to accept order");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to completely delete this order?")) return;
        try {
            const res = await api.delete(`/admin/orders/delete/${id}`);
            if (res.data.success) {
                toast.success("Order deleted!");
                setOrders(orders.filter(o => o.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete order:", error);
            toast.error(error.response?.data?.message || "Failed to delete order");
        }
    };


    const renderItems = (itemsJson) => {
        try {
            const items = typeof itemsJson === 'string' ? JSON.parse(itemsJson) : itemsJson;
            if (!items || !items.length) return <span className="text-gray-400 font-normal">No items</span>;
            
            return (
                <div className="flex flex-col gap-2">
                    {items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center pr-10">
                            <span className="text-[#111] font-normal text-[13px]">{item.name} {item.selectedColor && <span className="text-gray-400 capitalize">({item.selectedColor})</span>}</span>
                            <span className="text-gray-400 font-normal text-[13px]">x {item.quantity}</span>
                        </div>
                    ))}
                </div>
            );
        } catch (e) {
            return <span className="text-gray-400 font-normal">Invalid items format</span>;
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-10">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Orders</h1>
                        <p className="text-gray-500 text-[13px]">Manage and fulfill pending user orders</p>
                    </div>
                </div>

                <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="px-8 py-5 w-[20%]">Customer</th>
                                    <th className="px-8 py-5 w-[30%]">Products & Qty</th>
                                    <th className="px-8 py-5">Total</th>
                                    <th className="px-8 py-5">Delivery Address</th>
                                    <th className="px-8 py-5">Order Date</th>
                                    <th className="px-8 py-5 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-10 text-center text-gray-400">Loading pending orders...</td>
                                    </tr>
                                ) : orders.length > 0 ? (
                                    orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-8 py-6 align-top">
                                                <div className="flex flex-col gap-1">
                                                    <span className="font-bold text-[#111] text-[13px]">{order.customer_email || 'N/A'}</span>
                                                    <span className="text-gray-500 font-normal text-[13px]">{order.customer_name || 'N/A'}</span>
                                                    <span className="text-gray-400 font-normal text-[13px]">{order.customer_phone || 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 align-top">
                                                {renderItems(order.items)}
                                            </td>
                                            <td className="px-8 py-6 align-top font-bold text-[#111] whitespace-nowrap">
                                                LKR {parseFloat(order.total_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-8 py-6 align-top text-gray-500 font-normal text-[13px] max-w-[200px]">
                                                {order.shipping_address || 'No address provided'}
                                            </td>
                                            <td className="px-8 py-6 align-top text-gray-500 font-normal text-[13px]">
                                                {new Date(order.created_at).toISOString().replace('T', ' ').substring(0, 16)}
                                            </td>
                                            <td className="px-8 py-6 align-top">
                                                <div className="flex flex-col gap-2 items-center">
                                                    <button 
                                                        onClick={() => handleAccept(order.id)}
                                                        className="w-[90px] bg-[#10b981] text-white py-1.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider hover:bg-[#059669] transition-colors"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(order.id)}
                                                        className="w-[90px] bg-[#ef4444] text-white py-1.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider hover:bg-[#dc2626] transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-10 text-center text-gray-400">No pending orders found.</td>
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

export default AdminOrders;
