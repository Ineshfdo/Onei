import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import AdminHeader from '../../components/AdminHeader';

const AdminCustomers = () => {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) setUser(JSON.parse(userData));
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const res = await api.get('/admin/customers');
            if (res.data.success) {
                setCustomers(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch customers:", error);
            toast.error("Failed to fetch customers data");
        } finally {
            setLoading(false);
        }
    };

    
    const handleDelete = async (id) => {
        if (!window.confirm("Are you certain you want to permanently delete this customer account? All associated user data will be irretrievable.")) return;
        try {
            const res = await api.delete(`/admin/customers/delete/${id}`);
            if (res.data.success) {
                toast.success("Customer perfectly deleted!");
                setCustomers(customers.filter(c => c.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete user:", error);
            toast.error(error.response?.data?.message || "Failed to delete customer natively");
        }
    };


    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString() + ", " + date.toLocaleTimeString();
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-10">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Customers</h1>
                        <p className="text-gray-500 text-[13px]">Manage your registered platform customers</p>
                    </div>
                </div>

                <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#fcfdfe] text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] border-b border-gray-100">
                                    <th className="px-8 py-5">Customer Name</th>
                                    <th className="px-8 py-5">Email Address</th>
                                    <th className="px-8 py-5">Registered Date</th>
                                    <th className="px-8 py-5 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-8 py-10 text-center text-gray-400 italic font-normal">Loading customer database...</td>
                                    </tr>
                                ) : customers.length > 0 ? (
                                    customers.map((customer) => (
                                        <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-8 py-6 font-normal text-[#111] align-middle">{customer.name}</td>
                                            <td className="px-8 py-6 text-gray-500 font-normal align-middle italic">{customer.email}</td>
                                            <td className="px-8 py-6 text-gray-400 font-normal italic text-sm align-middle">
                                                {formatDate(customer.created_at)}
                                            </td>
                                            <td className="px-8 py-6 align-middle">
                                                <div className="flex justify-center">
                                                    <button 
                                                        onClick={() => handleDelete(customer.id)}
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
                                        <td colSpan="4" className="px-8 py-10 text-center text-gray-400 font-normal italic">No registered customers found.</td>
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

export default AdminCustomers;
