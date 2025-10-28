'use client';
export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function VerifyOtpInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // login or signup
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthorization = () => {
      const otpData = sessionStorage.getItem("otpAllowed");

      if (!otpData) {
        if (type === "signup") router.replace("/register");
        else router.replace("/login");
        return;
      }

      try {
        const data = JSON.parse(otpData);
        const currentTime = Date.now();

        if (data.expiry && currentTime > data.expiry) {
          sessionStorage.removeItem("otpAllowed");
          alert("Session expired. Please try again.");
          if (type === "signup") router.replace("/register");
          else router.replace("/login");
          return;
        }

        if (data.type !== type) {
          sessionStorage.removeItem("otpAllowed");
          router.replace("/login");
          return;
        }

        setIsLoading(false);
      } catch {
        sessionStorage.removeItem("otpAllowed");
        router.replace("/login");
      }
    };

    checkAuthorization();
  }, [router, type]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      console.log("Verifying OTP:", otp);
      sessionStorage.removeItem("otpAllowed");
      router.push("/dashboard");
    } catch (error) {
      console.error("OTP verification failed:", error);
      alert("Invalid OTP. Please try again.");
    }
  };

  const handleResendOTP = () => {
    console.log("Resending OTP...");
    const otpData = sessionStorage.getItem("otpAllowed");
    if (otpData) {
      try {
        const data = JSON.parse(otpData);
        data.expiry = Date.now() + (5 * 60 * 1000);
        sessionStorage.setItem("otpAllowed", JSON.stringify(data));
      } catch (error) {
        console.error("Error updating session:", error);
      }
    }
    alert("OTP has been resent to your registered mobile number");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Verifying access...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[250px] md:min-h-screen">
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full"></div>

        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Welcome to<br />Mentoroid
          </h1>
          <p className="text-base md:text-xl opacity-90 leading-relaxed">
            Clarify gives you the blocks & components you need to create a truly professional website.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-white p-6 md:p-16 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-6 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
              Verify your mobile number
            </h2>
            <p className="text-sm md:text-base text-gray-600 opacity-80 leading-relaxed">
              We have sent an OTP to your registered mobile number.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                maxLength="6"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit OTP"
                className="w-full px-4 py-3 md:py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 md:py-3.5 rounded-lg transition-all duration-200"
            >
              Verify OTP
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResendOTP}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Didn't receive the code? Resend OTP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtp() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyOtpInner />
    </Suspense>
  );
}
