import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import { 
  BarChart2, 
  Package, 
  ShoppingCart, 
  Users, 
  PlusCircle, 
  MessageSquare
} from 'lucide-react';
import AdminHeader from '../../components/AdminHeader';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalProducts: 44,
        registeredCustomers: 2,
        totalOrders: 5,
        acceptedOrders: 2
    });
    const [latest, setLatest] = useState({
        latestProducts: [],
        latestOrders: [],
        latestUsers: [],
        latestFeedback: []
    });
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsRes, latestRes] = await Promise.all([
                api.get('/admin/dashboard/stats').catch(() => ({ data: { success: false } })),
                api.get('/admin/dashboard/latest').catch(() => ({ data: { success: false } }))
            ]);
            
            if (statsRes.data?.success) {
                setStats(statsRes.data.data);
            }
            if (latestRes.data?.success) {
                setLatest(latestRes.data.data);
            }
        } catch (error) {
            console.error("Dashboard data fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString() + ", " + date.toLocaleTimeString();
    };

    // Reusable Table Component
    const DashboardTable = ({ title, columns, data, renderRow, viewAllLink, actionBtn }) => (
        <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="px-8 py-6 flex justify-between items-center bg-white border-b border-gray-50">
                <h3 className="text-xl font-normal text-[#111] Outfit tracking-tight">{title}</h3>
                {actionBtn && actionBtn}
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-[#fcfdfe] text-[10px] font-normal text-gray-400 uppercase tracking-[0.15em] border-b border-gray-50">
                            {columns.map(col => (
                                <th key={col} className="px-8 py-5 italic">{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data && data.length > 0 ? (
                            data.map((item, idx) => renderRow(item, idx))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-8 py-10 text-center text-gray-400 italic font-normal">No records found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f8f9fc] font-sans pb-20">
            <AdminHeader />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-10">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
                    <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-100 group">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[12px] font-normal text-gray-400 uppercase tracking-widest italic">Total Products</span>
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                                <Package className="text-blue-500" />
                            </div>
                        </div>
                        <div className="text-4xl font-normal text-[#111] mb-1 Outfit">{stats.totalProducts}</div>
                    </div>
                    <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-100 group">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[12px] font-normal text-gray-400 uppercase tracking-widest italic">Registered Customers</span>
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                                <Users className="text-emerald-500" />
                            </div>
                        </div>
                        <div className="text-4xl font-normal text-[#111] mb-1 Outfit">{stats.registeredCustomers}</div>
                    </div>
                    <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-100 group">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[12px] font-normal text-gray-400 uppercase tracking-widest italic">Total Orders</span>
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                                <ShoppingCart className="text-amber-500" />
                            </div>
                        </div>
                        <div className="text-4xl font-normal text-[#111] mb-1 Outfit">{stats.totalOrders}</div>
                    </div>
                    <div className="bg-white p-8 rounded-[20px] shadow-sm border border-gray-100 group">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[12px] font-normal text-gray-400 uppercase tracking-widest italic">Accepted Orders</span>
                            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                                <BarChart2 className="text-purple-500" />
                            </div>
                        </div>
                        <div className="text-4xl font-normal text-[#111] mb-1 Outfit">{stats?.acceptedOrders || 0}</div>
                        <div className="text-[11px] font-normal text-gray-400 tracking-tight">Total: {(stats?.acceptedTotalValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} LKR</div>
                    </div>
                </div>

                {/* Latest Products */}
                <DashboardTable 
                    title="Latest Products" 
                    columns={['Product Name', 'Category', 'Price']}
                    data={latest.latestProducts}
                    actionBtn={
                        <Link to="/admin/products/add" className="bg-[#0070f3] text-white px-5 py-2.5 rounded-lg text-[13px] font-normal flex items-center gap-2 shadow-sm">
                            <PlusCircle size={16} /> Add New Product
                        </Link>
                    }
                    renderRow={(item, idx) => (
                        <tr key={idx} className="group">
                            <td className="px-8 py-5 font-normal text-gray-800 italic">{item.name}</td>
                            <td className="px-8 py-5 text-gray-500 italic">{item.category}</td>
                            <td className="px-8 py-5 font-normal text-[#111] italic">{parseFloat(item.price).toLocaleString()}</td>
                        </tr>
                    )}
                />

                {/* Latest Orders */}
                <DashboardTable 
                    title="Latest Orders" 
                    columns={['Customer', 'Products', 'Quantity', 'Total']}
                    data={latest.latestOrders}
                    viewAllLink="/admin/dashboard/orders"
                    renderRow={(item, idx) => {
                        let itm_parsed = [];
                        try { itm_parsed = JSON.parse(item.items); } catch(e) {}
                        return (
                            <tr key={idx}>
                                <td className="px-8 py-5 font-normal text-gray-800 italic">{item.customer_name}</td>
                                <td className="px-8 py-5 text-gray-500 italic max-w-sm">
                                    {itm_parsed?.map((itm, i) => (
                                        <div key={i}>{itm.name}</div>
                                    )) || 'N/A'}
                                </td>
                                <td className="px-8 py-5 text-gray-500 font-normal italic">
                                    {itm_parsed?.map((itm, i) => (
                                        <div key={i}>{itm.quantity || 1}</div>
                                    )) || 1}
                                </td>
                                <td className="px-8 py-5 font-normal text-[#111] italic">{parseFloat(item.total_amount).toLocaleString()}</td>
                            </tr>
                        );
                    }}
                />

                {/* Latest Customers */}
                <DashboardTable 
                    title="Latest Customers" 
                    columns={['Customer Name', 'Email', 'Registered Date']}
                    data={latest.latestUsers}
                    viewAllLink="/admin/dashboard/customers"
                    renderRow={(item, idx) => (
                        <tr key={idx}>
                            <td className="px-8 py-5 font-normal text-gray-800 italic">{item.name}</td>
                            <td className="px-8 py-5 text-gray-500 italic font-normal">{item.email}</td>
                            <td className="px-8 py-5 text-gray-400 font-normal italic text-sm">{formatDate(item.createdAt || '2026-03-14T10:57:38Z')}</td>
                        </tr>
                    )}
                />

                {/* Latest Feedback */}
                <DashboardTable 
                    title="Latest Feedback" 
                    columns={['Name', 'Email', 'Subject', 'Message']}
                    data={latest.latestFeedback}
                    renderRow={(item, idx) => (
                        <tr key={idx}>
                            <td className="px-8 py-5 font-normal text-gray-800 italic">{item.name}</td>
                            <td className="px-8 py-5 text-gray-500 italic font-normal">{item.email}</td>
                            <td className="px-8 py-5 text-gray-600 font-normal italic">{item.subject || 'Inquiry'}</td>
                            <td className="px-8 py-5 text-gray-400 italic max-w-xs truncate">{item.message}</td>
                        </tr>
                    )}
                />
            </main>
        </div>
    );
};

export default AdminDashboard;
