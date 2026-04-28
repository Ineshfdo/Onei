import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import AdminHeader from '../../components/AdminHeader';

const AdminUsers = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toggling, setToggling] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) setUser(JSON.parse(userData));
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await api.get('/admin/users');
            if (res.data.success) {
                setUsers(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
            toast.error("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    const handleToggleRole = async (id, currentRole, name) => {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        if (!window.confirm(`Change "${name}" from ${currentRole} to ${newRole}?`)) return;
        
        try {
            setToggling(id);
            const res = await api.patch(`/admin/users/toggle-role/${id}`);
            if (res.data.success) {
                toast.success(`${name} is now a ${res.data.newRole}`);
                setUsers(users.map(u => u.id === id ? { ...u, role: res.data.newRole } : u));
            }
        } catch (error) {
            console.error("Failed to toggle role:", error);
            toast.error("Failed to update user role");
        } finally {
            setToggling(null);
        }
    };


    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-10">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h1 className="text-[28px] font-normal text-[#111] Outfit tracking-tight mb-1">Users</h1>
                        <p className="text-gray-500 text-[13px]">Manage all platform users and their roles</p>
                    </div>
                </div>

                <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#fcfdfe] text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] border-b border-gray-100">
                                    <th className="px-8 py-5">Name</th>
                                    <th className="px-8 py-5">Email Address</th>
                                    <th className="px-8 py-5">Current Role</th>
                                    <th className="px-8 py-5">Registered</th>
                                    <th className="px-8 py-5 text-center">Toggle Role</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-10 text-center text-gray-400 italic font-normal">Loading users...</td>
                                    </tr>
                                ) : users.length > 0 ? (
                                    users.map((u) => (
                                        <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-8 py-6 font-normal text-[#111] align-middle">{u.name}</td>
                                            <td className="px-8 py-6 text-gray-500 font-normal align-middle italic">{u.email}</td>
                                            <td className="px-8 py-6 align-middle">
                                                <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-gray-400 font-normal italic text-sm align-middle">
                                                {formatDate(u.created_at)}
                                            </td>
                                            <td className="px-8 py-6 align-middle">
                                                <div className="flex justify-center">
                                                    <button
                                                        onClick={() => handleToggleRole(u.id, u.role, u.name)}
                                                        disabled={toggling === u.id}
                                                        className={`px-4 py-1.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                                            u.role === 'admin'
                                                                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                                : 'bg-blue-600 text-white hover:bg-blue-700'
                                                        } disabled:opacity-50`}
                                                    >
                                                        {toggling === u.id ? '...' : u.role === 'admin' ? 'Make User' : 'Make Admin'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-10 text-center text-gray-400 font-normal italic">No users found.</td>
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

export default AdminUsers;
