"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import Cookies from "js-cookie";

function VerifyOtpInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const type = searchParams.get("type");

  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!email || !type) {
      router.push(type === "signup" ? "/register" : "/login");
      return;
    }
    setIsLoading(false);
  }, [email, type, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      setSubmitting(true);
      const response = await axios.post(
        "https://mentoroid-backend-api.up.railway.app/admin-auth/auth/verify-otp",
        { email, otp },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("OTP verify response:", response.data); // 🔹 log full response

      const data = response.data;

      if (data.success) {
        alert("OTP verified successfully!");

        // Store token in cookies
        if (data.token) {
          Cookies.set("authToken", data.token, {
            expires: 1, // 1 day
            secure: true,
            sameSite: "Strict",
            path: "/",
          });
        }

        // Store user data if available
        if (data.user) {
          Cookies.set("user", JSON.stringify(data.user), {
            expires: 1,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Strict",
            path: "/",
          });
        }

        router.push("/dashboard");
      } else {
        alert(data.message || "OTP verification failed. Please try again.");
      }
    } catch (error) {
      console.error("OTP verification failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to verify OTP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      // Call backend API for resending OTP if available
      const response = await axios.post(
        "https://mentoroid-backend-api.up.railway.app/admin-auth/auth/resend-otp",
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Resend OTP response:", response.data);

      alert(response.data.message || "OTP resent successfully!");
    } catch (error) {
      console.error("Resend OTP failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to resend OTP.");
    }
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
            Verify Your<br />Mentoroid Account
          </h1>
          <p className="text-base md:text-xl opacity-90 leading-relaxed">
            Enter the 6-digit code sent to <span className="font-semibold">{email}</span>.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-white p-6 md:p-16 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Login
          </Link>

          <div className="mb-6 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Enter OTP</h2>
            <p className="text-sm md:text-base text-gray-600 opacity-80 leading-relaxed">
              We've sent a 6-digit OTP to your registered email address.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">6-Digit OTP</label>
              <input
                type="text"
                maxLength="6"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-2xl tracking-widest font-semibold"
                required
                autoFocus
              />
              <p className="text-xs text-gray-500 mt-2 text-center">Enter the code sent to {email}</p>
            </div>

            <button
              type="submit"
              disabled={submitting || otp.length !== 6}
              className={`w-full ${
                submitting || otp.length !== 6 ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              } text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg`}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Verifying...
                </span>
              ) : (
                "Verify OTP"
              )}
            </button>

            <div className="space-y-3">
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline"
                >
                  Didn't receive the code? Resend OTP
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Your data is secure and encrypted
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtp() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <div className="text-gray-600">Loading...</div>
          </div>
        </div>
      }
    >
      <VerifyOtpInner />
    </Suspense>
  );
}
