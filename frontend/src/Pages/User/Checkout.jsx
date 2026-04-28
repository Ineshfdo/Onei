import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/axios";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import toast from "react-hot-toast";
import { CreditCard, Truck, User, Mail, Phone, MapPin, Calculator, ShieldCheck } from "lucide-react";

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const Checkout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const resolveImageSrc = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/100x100?text=No+Img';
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

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");

    if (!storedUser) {
      toast.error("Please login to access the checkout page!", { id: "auth-error" });
      navigate("/");
      return;
    }

    if (storedCart.length === 0) {
      toast.error("Your cart is empty!");
      navigate("/cart");
      return;
    }

    setUser(storedUser);
    setCart(storedCart);
    setFormData((prev) => ({
      ...prev,
      name: storedUser.name,
      email: storedUser.email,
    }));
  }, [navigate]);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.phone.match(/^\+?[0-9]{10,15}$/)) {
      toast.error("Please enter a valid phone number!");
      return;
    }

    if (formData.address.length < 10) {
      toast.error("Please provide a complete shipping address.");
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        user_id: user.id,
        items: cart,
        total_amount: subtotal,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: formData.address,
      };

      const res = await api.post("/orders/create", orderData);
      if (res.data.success) {
        toast.success("Order details saved! Redirecting to payment...");
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));
        
        if (res.data.url) {
          setTimeout(() => {
            window.location.href = res.data.url;
          }, 1500);
        } else {
          setTimeout(() => navigate("/"), 2000);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to process order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow max-w-[1280px] mx-auto w-full px-6 py-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-12 Outfit tracking-tight">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Shipping Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <Truck size={20} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Shipping Information</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <User size={18} />
                      </div>
                      <input
                        type="text"
                        required
                        readOnly
                        className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-gray-500 font-medium cursor-not-allowed"
                        value={formData.name}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <Mail size={18} />
                      </div>
                      <input
                        type="email"
                        required
                        readOnly
                        className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-gray-500 font-medium cursor-not-allowed"
                        value={formData.email}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Phone size={18} />
                    </div>
                    <input
                      type="tel"
                      required
                      className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-1 focus:ring-black outline-none transition-all text-gray-900 font-medium placeholder:text-gray-300"
                      placeholder="+94 77 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 pl-1">Shipping Address</label>
                  <div className="relative">
                    <div className="absolute top-4 left-4 text-gray-400">
                      <MapPin size={18} />
                    </div>
                    <textarea
                      required
                      className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-1 focus:ring-black outline-none transition-all text-gray-900 font-medium placeholder:text-gray-300 min-h-[120px]"
                      placeholder="Street address, City, Province, Postal Code"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="bg-blue-50 p-6 rounded-3xl flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Credit / Debit Card</p>
                      <p className="text-xs text-blue-600/70 font-medium tracking-tight">Secure payment powered by Stripe.</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-5 bg-black text-white rounded-3xl font-bold text-lg hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 active:scale-95 disabled:bg-gray-300 disabled:shadow-none"
                  >
                    {loading ? "Processing..." : "Pay with Card"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gray-50 text-gray-700 rounded-xl flex items-center justify-center">
                  <Calculator size={20} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Order Summary</h2>
              </div>

              <div className="max-h-[300px] overflow-y-auto no-scrollbar space-y-4 mb-8">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedColor}`} className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center p-2 flex-shrink-0 border border-gray-50">
                      <img src={resolveImageSrc(item.image)} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-[14px] text-gray-900 line-clamp-1">{item.name}</p>
                      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{item.quantity} × LKR {item.price.toLocaleString()}</p>
                    </div>
                    <p className="font-bold text-gray-900">LKR {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-gray-50">
                <div className="flex justify-between font-bold text-gray-900 text-lg">
                  <span>Total Amount</span>
                  <span>LKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 mt-6">
                  <ShieldCheck size={18} className="text-blue-500" />
                  <p className="text-xs font-medium italic">Tax and shipping will be calculated during delivery.</p>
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

export default Checkout;
