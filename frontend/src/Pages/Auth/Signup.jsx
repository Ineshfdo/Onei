import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/axios';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';

const Signup = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const isStrongPassword = (password) => {
        const minLength = 8;
        const hasCapital = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        return password.length >= minLength && hasCapital && hasNumber && hasSpecial;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }

        if (!isStrongPassword(formData.password)) {
            toast.error("Password is too weak! Use at least 8 characters, a capital letter, a number, and a special character.");
            return;
        }

        setLoading(true);
        try {
            const res = await api.post('/auth/signup', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            if (res.data.success) {
                const user = res.data.data;
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('token', user.token);
                toast.success(`Welcome to Onei, ${user.name}!`);
                
                window.dispatchEvent(new Event('authChange'));
                
                if (user.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/');
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const res = await api.post('/auth/google', { token: credentialResponse.credential });
            if (res.data.success) {
                const user = res.data.data;
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('token', user.token);
                toast.success(`Welcome to Onei, ${user.name}!`);
                
                window.dispatchEvent(new Event('authChange'));

                if (user.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/');
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Google Authentication failed");
        }
    };

    const handleGoogleError = () => {
        toast.error("Google Signup Failed");
    };

    return (
        <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-[450px] w-full bg-white rounded-[32px] shadow-sm p-10 md:p-14 border border-gray-100">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-[#111] mb-2 Outfit tracking-tight">Onei</h1>
                    <p className="text-gray-500 text-[15px]">Create your account</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <input
                            type="text"
                            required
                            className="block w-full px-5 py-4 bg-white border border-gray-200 rounded-[14px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-700 placeholder:text-gray-400 font-normal transition-all"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <input
                            type="email"
                            required
                            className="block w-full px-5 py-4 bg-white border border-gray-200 rounded-[14px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-700 placeholder:text-gray-400 font-normal transition-all"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            className="block w-full px-5 py-4 pr-12 bg-white border border-gray-200 rounded-[14px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-700 placeholder:text-gray-400 font-normal transition-all"
                            placeholder="Password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                        <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            className="block w-full px-5 py-4 pr-12 bg-white border border-gray-200 rounded-[14px] focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-700 placeholder:text-gray-400 font-normal transition-all"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        />
                        <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-4 px-4 rounded-[14px] bg-[#0070f3] text-white font-semibold text-[16px] hover:bg-blue-600 focus:outline-none transition-all active:scale-[0.98] disabled:bg-gray-300"
                        >
                            {loading ? "Creating Account..." : "Sign Up"}
                        </button>
                    </div>
                </form>

                <div className="mt-6 flex items-center justify-between">
                    <span className="border-b w-1/5 lg:w-1/4"></span>
                    <span className="text-xs text-center text-gray-400 uppercase tracking-widest font-bold">Or continue with</span>
                    <span className="border-b w-1/5 lg:w-1/4"></span>
                </div>

                <div className="mt-6 flex justify-center w-full">
                    <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                        size="large"
                        theme="outline"
                        width="340"
                    />
                </div>

                <p className="mt-8 text-center text-[14px] text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-[#0070f3] hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
