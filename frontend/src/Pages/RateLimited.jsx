import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const RateLimited = () => {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState(20);

    useEffect(() => {
        if (timeLeft <= 0) {
            window.location.href = '/';
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);
    return (
        <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-6 text-center font-sans">
            <div className="bg-white p-10 sm:p-14 rounded-[2em] shadow-sm border border-gray-100 max-w-lg w-full flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                    <AlertTriangle size={40} className="text-orange-500" />
                </div>
                
                <h1 className="text-3xl font-bold text-[#111] mb-4 tracking-tight">
                    Too Many Requests
                </h1>
                
                <p className="text-gray-500 mb-8 leading-relaxed text-[15px]">
                    We've detected unusual activity from your network and have temporarily paused your access to ensure the stability of our platform. Please wait {timeLeft} seconds before trying again.
                </p>

                <div className="bg-gray-50 rounded-xl p-5 mb-8 w-full border border-gray-100/60 font-mono">
                    <div className="flex justify-between items-center text-[13px] mb-2">
                        <span className="text-gray-400 font-sans tracking-wide">Error Code</span>
                        <span className="font-semibold text-gray-700">HTTP_429</span>
                    </div>
                    <div className="flex justify-between items-center text-[13px]">
                        <span className="text-gray-400 font-sans tracking-wide">Status</span>
                        <span className="text-orange-600 tracking-wide text-[11px] px-2 py-0.5 bg-orange-100 rounded uppercase font-bold">Rate_Limited</span>
                    </div>
                </div>

                <button
                    disabled={true}
                    className="w-full bg-[#111] opacity-50 cursor-not-allowed text-white py-4 rounded-xl font-semibold tracking-wide transition-all flex items-center justify-center gap-2"
                >
                    Resuming in {timeLeft}s...
                </button>
            </div>
            
            <p className="mt-12 text-gray-400 text-[11px] font-medium tracking-widest uppercase">
                &copy; {new Date().getFullYear()} ONEI. Security Systems.
            </p>
        </div>
    );
};

export default RateLimited;
