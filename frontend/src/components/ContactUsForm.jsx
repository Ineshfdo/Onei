import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const ContactUsForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = "Valid email is required";
    }

    const phoneRegex = /^[0-9+\-()\s]{7,15}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
      newErrors.phone = "Valid phone number is required";
    }

    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for the field being typed in
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      await api.post(`/contact`, formData);
      
      setIsSuccess(true);
      toast.success("Thank you for your feedback");
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Hide inline success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#fafafa] py-20 px-6 md:px-12 lg:px-24 font-[Inter,system-ui,sans-serif]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
        
        {/* Left Side: Form */}
        <div className="flex flex-col justify-start pb-8">
          <h2 className="text-[3.25rem] font-bold text-[#111] mb-10 tracking-tighter leading-none mt-4">Contact Us</h2>
          
          {/* Inline Success Message Animation */}
          <div 
            className={`flex items-start gap-3 bg-[#f2fbf4] text-[#2e7d32] border border-[#c8e6c9] p-4 rounded-lg mb-8 overflow-hidden transition-all duration-500 ease-in-out ${
              isSuccess ? 'max-h-[100px] opacity-100' : 'max-h-0 opacity-0 mb-0 border-transparent p-0'
            }`}
          >
            <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm font-medium">Thanks for contacting us. We'll get back to you as soon as possible.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name" 
                  className={`w-full bg-[#f4f4f5] rounded-md px-5 py-4 text-[14px] text-[#111] placeholder:text-[#888] outline-none transition-colors border-0 focus:bg-[#ebebeb] ${errors.name ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.name}</p>}
              </div>
              
              <div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email" 
                  className={`w-full bg-[#f4f4f5] rounded-md px-5 py-4 text-[14px] text-[#111] placeholder:text-[#888] outline-none transition-colors border-0 focus:bg-[#ebebeb] ${errors.email ? 'ring-1 ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number" 
                className={`w-full bg-[#f4f4f5] rounded-md px-5 py-4 text-[14px] text-[#111] placeholder:text-[#888] outline-none transition-colors border-0 focus:bg-[#ebebeb] ${errors.phone ? 'ring-1 ring-red-500' : ''}`}
                disabled={isSubmitting}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.phone}</p>}
            </div>

            <div>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message" 
                rows="6"
                className={`w-full bg-[#f4f4f5] rounded-md px-5 py-4 text-[14px] text-[#111] placeholder:text-[#888] outline-none transition-colors resize-none border-0 focus:bg-[#ebebeb] ${errors.message ? 'ring-1 ring-red-500' : ''}`}
                disabled={isSubmitting}
              ></textarea>
              {errors.message && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-[#18181b] hover:bg-[#000] text-white px-8 py-3.5 rounded-full font-medium text-[14px] tracking-wide transition-all disabled:opacity-70 disabled:hover:bg-[#18181b] mt-3"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
          </form>

          <p className="mt-8 text-[11px] text-gray-500 font-medium">
            This site is protected by hCaptcha and the hCaptcha Privacy Policy and Terms of Service apply.
          </p>
        </div>

        {/* Right Side: Map */}
        <div className="h-[500px] w-full bg-[#f4f4f5] rounded-3xl overflow-hidden self-stretch mt-4">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15844.022941585292!2d79.8465053!3d6.8849767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25b631d8e64e5%3A0x2a3e0b2dbefbcbb0!2sBambalapitiya%2C%20Colombo%2004!5e0!3m2!1sen!2slk!4v1711200000000!5m2!1sen!2slk" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale-[20%] contrast-[110%]"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default ContactUsForm;
