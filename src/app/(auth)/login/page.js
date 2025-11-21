"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { X, Lock, Mail, CheckCircle, Loader2 } from "lucide-react";

const API_URL = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_API_URL : "";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, loading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Forgot Password Modal States
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [step, setStep] = useState(1); // 1: email, 2: otp, 3: new password
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState("");

  const modalRef = useRef(null);
  const otpInputRef = useRef(null);

  // If already logged in → redirect to dashboard
  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  // prevent background scroll when modal open
  useEffect(() => {
    if (showForgotModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showForgotModal]);

  // Close modal on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && showForgotModal) {
        closeForgotModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showForgotModal]);

  // Focus OTP input when entering step 2
  useEffect(() => {
    if (step === 2 && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [step]);

  const resetForgotState = () => {
    setStep(1);
    setForgotEmail("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
    setForgotError("");
    setForgotSuccess("");
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
    resetForgotState();
  };

  // Login Handler (AuthContext handles redirect)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please enter both email and password");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      await login(email, password);
      // AuthProvider or useEffect will redirect if login success
      router.replace("/dashboard");

    } catch (error) {
      // Gracefully parse error message
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Invalid credentials. Please try again.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  // Helper: safe fetch + safe json parse + error handle
  const safeFetchJson = async (url, options) => {
    const res = await fetch(url, options);
    let data = null;
    try {
      data = await res.json();
    } catch {
      // ignore JSON parse error, keep data = null
    }
    if (!res.ok) {
      const message = data?.message || res.statusText || "Request failed";
      const err = new Error(message);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  };

  // Forgot Password: Send OTP
  const sendOtp = async () => {
    setForgotError("");
    setForgotSuccess("");
    if (!forgotEmail || !forgotEmail.includes("@")) {
      setForgotError("Please enter a valid email");
      return;
    }
    if (!API_URL) {
      setForgotError("Server URL not configured (NEXT_PUBLIC_API_URL).");
      return;
    }

    setForgotLoading(true);

    try {
      await safeFetchJson(`${API_URL}/user/forget-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });

      setForgotSuccess("OTP sent to your email!");
      setStep(2);
    } catch (err) {
      setForgotError(err.message || "Failed to send OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    setForgotError("");
    if (otp.length !== 6) {
      setForgotError("Please enter the 6-digit OTP");
      return;
    }
    if (!API_URL) {
      setForgotError("Server URL not configured (NEXT_PUBLIC_API_URL).");
      return;
    }

    setForgotLoading(true);

    try {
      await safeFetchJson(`${API_URL}/user/verify-forget-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, otp }),
      });

      setForgotSuccess("OTP verified successfully!");
      setStep(3);
    } catch (err) {
      setForgotError(err.message || "Invalid or expired OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  // Reset Password
  const resetPassword = async () => {
    if (newPassword !== confirmPassword) {
      return setForgotError("Passwords do not match");
    }
    if (newPassword.length < 6) {
      return setForgotError("Password must be at least 6 characters");
    }
    if (!API_URL) {
      setForgotError("Server URL not configured (NEXT_PUBLIC_API_URL).");
      return;
    }

    setForgotError("");
    setForgotLoading(true);

    try {
      await safeFetchJson(`${API_URL}/user/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, newPassword }),
      });

      setForgotSuccess("Password changed successfully!");
      // Close after short pause
      setTimeout(() => {
        closeForgotModal();
      }, 1400);
    } catch (err) {
      setForgotError(err.message || "Failed to reset password");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* LEFT: Branding */}
        <div className="w-full lg:w-1/2 bg-gradient-to-br from-blue-500 to-blue-700 text-white p-10 lg:p-16 flex flex-col justify-center items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/5" aria-hidden="true"></div>
          <div className="relative z-10 text-center lg:text-left max-w-lg">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Welcome Back
              <br />
              to <span className="text-yellow-300">MentoroidAI</span>
            </h1>
            <p className="text-lg lg:text-xl opacity-90 mb-10">
              Your personal AI mentor is waiting to help you grow.
            </p>
            <Image
              src="/assets/mentoroid.png"
              alt="MentoroidAI"
              width={420}
              height={420}
              className="rounded-2xl shadow-2xl mx-auto lg:mx-0"
              priority
            />
          </div>
        </div>

        {/* RIGHT: Login Form */}
        <div className="w-full lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center lg:text-left">
              Login Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  required
                  autoComplete="email"
                  aria-required="true"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  required
                  autoComplete="current-password"
                  aria-required="true"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {errorMsg && (
                <p className="text-red-600 bg-red-50 px-4 py-3 rounded-lg text-center font-medium" role="alert">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || authLoading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-3 disabled:opacity-70"
                aria-disabled={loading || authLoading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="text-blue-600 font-bold hover:underline">
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
        >
          <div
            ref={modalRef}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative"
          >
            <button
              onClick={closeForgotModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              aria-label="Close reset password modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-10 h-10 text-blue-600" />
              </div>
              <h3 id="forgot-title" className="text-2xl font-bold">
                {step === 1 && "Reset Password"}
                {step === 2 && "Enter OTP"}
                {step === 3 && "Set New Password"}
              </h3>
            </div>

            {forgotError && (
              <p className="text-red-600 text-center mb-4 bg-red-50 py-2 rounded-lg" role="alert">
                {forgotError}
              </p>
            )}
            {forgotSuccess && (
              <p
                className="text-green-600 text-center mb-4 flex items-center justify-center gap-2"
                role="status"
              >
                <CheckCircle className="w-5 h-5" /> {forgotSuccess}
              </p>
            )}

            {/* Step 1: Enter Email */}
            {step === 1 && (
              <div className="space-y-5">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Your registered email"
                  className="w-full px-5 py-4 border rounded-xl text-center text-lg"
                  aria-label="Registered email for password reset"
                  autoComplete="email"
                />
                <button
                  onClick={sendOtp}
                  disabled={forgotLoading || !forgotEmail.includes("@")}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70 flex justify-center items-center gap-2"
                  aria-disabled={forgotLoading || !forgotEmail.includes("@")}
                >
                  {forgotLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />}
                  {forgotLoading ? "Sending..." : "Send OTP"}
                </button>
              </div>
            )}

            {/* Step 2: Enter OTP */}
            {step === 2 && (
              <div className="space-y-5">
                <input
                  ref={otpInputRef}
                  type="text"
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  className="w-full px-5 py-4 border rounded-xl text-center text-3xl tracking-widest font-mono"
                  aria-label="6-digit OTP"
                />
                <div className="flex gap-3">
                  <button
                    onClick={verifyOtp}
                    disabled={forgotLoading || otp.length !== 6}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70"
                  >
                    {forgotLoading ? "Verifying..." : "Verify OTP"}
                  </button>
                  <button
                    onClick={sendOtp}
                    disabled={forgotLoading}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl disabled:opacity-70"
                  >
                    {forgotLoading ? "..." : "Resend"}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <div className="space-y-5">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full px-5 py-4 border rounded-xl"
                  autoComplete="new-password"
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full px-5 py-4 border rounded-xl"
                  autoComplete="new-password"
                />
                <button
                  onClick={resetPassword}
                  disabled={forgotLoading || newPassword !== confirmPassword || newPassword.length < 6}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70"
                  aria-disabled={forgotLoading || newPassword !== confirmPassword || newPassword.length < 6}
                >
                  {forgotLoading ? "Updating..." : "Change Password"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
