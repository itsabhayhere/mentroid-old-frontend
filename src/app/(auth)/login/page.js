// src/app/(auth)/login/page.js
"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Mobile Number:', mobileNumber);
  
    if (mobileNumber.length < 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
  
    // Store authorization with expiry and type
    const otpSession = {
      allowed: true,
      type: "login",
      mobile: mobileNumber,
      expiry: Date.now() + (5 * 60 * 1000), // 5 minutes from now
      timestamp: Date.now()
    };
    
    sessionStorage.setItem("otpAllowed", JSON.stringify(otpSession));
    router.push("/verify-otp?type=login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section - Welcome */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[250px] md:min-h-screen">
        {/* Decorative circles */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full"></div>
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full"></div>

        <div className="relative Z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Welcome Back
            <br />
            to Mentoroid
          </h1>
          <p className="text-base md:text-xl opacity-90 leading-tight">
            Clarify gives you the blocks & components you need to create a truly
            professional website.
          </p>
        </div>
      </div>
        {/* Right Section - Form */}
        <div className="w-full md:w-1/2 bg-white p-6 md:p-16 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
                <div className="mb-8 md:mb-10">
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
                        Nice to see you again
                    </h2>
                    <p className="text-sm md:text-base text-gray-600">
                        Clarify gives you the blocks & components you need to create a truly professional website.
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                    {/* Login Label */}
                    <div className="text-lg md:text-xl font-semibold text-gray-900">
                        Login
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mobile number
                        </label>
                        <input type="tel" value={mobileNumber} onChange={(e)=> setMobileNumber(e.target.value)} pattern="[0-9]{10}"
                        placeholder="Enter you mobile number" className="w-full px-4 py-3 md:py-3.5 bg-gray-50 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"/>
                    </div>

                    <button type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 md:py-3.5 rounded-lg transition-all duration-200"> 
                        Send code
                    </button>

                    {/* or */}
                    <div className="flex items-center justify-center space-x-2">
                        <span className="w-16 h-px bg-gray-300"></span>
                        <span className="text-sm text-gray-500">or</span>
                        <span className="w-16 h-px bg-gray-300"></span>
                    </div>

                    {/* Google login  */}
                    <button type="button"
                        className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 md:py-3.5 rounded-lg transition-all duration-200 flex items-center justify-center space-x-3">
                        {/* google image svg */}
                        <Image
                        src="/google-logo.svg"
                        alt="Next.js logo"
                        width={20}
                        height={20}
                        priority
                        />
                        <span>Continue with Google</span>
                    </button>
                    
                </form>
            </div>
        </div>
    </div>
    
  );
}
