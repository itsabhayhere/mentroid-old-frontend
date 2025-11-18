"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, loading: authLoading } = useAuth();


import Cookies from "js-cookie";
import { loginUser } from "@/services/auth";
import { X, Lock, Mail, CheckCircle, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export default function LoginPage() {
  const router = useRouter();

  // Login States

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // YE SAHI TARIIKA HAI – useEffect mein redirect karo
  useEffect(() => {
    if (!authLoading && user) {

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

  // Redirect if already logged in
  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {

      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  // === LOGIN HANDLER ===
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setErrorMsg("Please enter both email and password");
      return;
    }
    setLoading(true);

    try {

      await login(email, password);
      // Login successful → useEffect khud redirect karega
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");

      const response = await loginUser({ email, password });
      const data = response.data;

      if (data?.message === "Login successful" && data?.user) {
        Cookies.set("user", JSON.stringify(data.user), {
          expires: 7,
          path: "/",
          sameSite: "strict",
          secure: true,
        });
        router.push("/dashboard");
      } else {
        setErrorMsg(data?.message || "Invalid credentials");
      }
    } catch (error) {
    //   console.error("Login error:", error);
      setErrorMsg(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Agar auth abhi load ho raha hai → loading dikhao
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  // Agar user already logged in hai → kuch render mat karo (useEffect redirect karega)
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 md:p-16 flex flex-col justify-center items-center text-center relative overflow-hidden">
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full"></div>
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full"></div>

        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-left">
            Welcome<br />to Mentoroid
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8 text-left">
            Clarity gives you the blocks & components you need.
          </p>
          <Image
            src="/assets/mentoroid.png"
            alt="Mentoroid"
            width={362}
            height={362}
            className="rounded-2xl object-contain mx-auto"
            priority
          />
=======
  // === FORGOT PASSWORD HANDLERS ===
  const sendOtp = async () => {
    setForgotError("");
    setForgotLoading(true);
    try {
      const res = await fetch(`${API_URL}/user/forget-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setForgotSuccess("OTP sent to your email!");
      setStep(2);
    } catch (err) {
      setForgotError(err.message || "Failed to send OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  const verifyOtp = async () => {
    setForgotError("");
    setForgotLoading(true);
    try {
      const res = await fetch(`${API_URL}/user/verify-forget-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setForgotSuccess("OTP verified!");
      setStep(3);
    } catch (err) {
      setForgotError(err.message || "Invalid or expired OTP");
    } finally {
      setForgotLoading(false);
    }
  };

  const resetPassword = async () => {
    if (newPassword !== confirmPassword) return setForgotError("Passwords don't match");
    if (newPassword.length < 6) return setForgotError("Password must be 6+ characters");

    setForgotError("");
    setForgotLoading(true);
    try {
      const res = await fetch(`${API_URL}/user/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setForgotSuccess("Password changed! Redirecting...");
      setTimeout(() => {
        setShowForgotModal(false);
        setStep(1);
        setForgotEmail("");
        setOtp("");
        setNewPassword("");
        setConfirmPassword("");
      }, 2000);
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
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative z-10 text-center lg:text-left max-w-lg">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Welcome Back<br />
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

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center md:text-left">
            Login Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6" suppressHydrationWarning>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
                required
                suppressHydrationWarning
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
                suppressHydrationWarning
              />
            </div>

            {error && <p className="text-red-600 text-center font-medium">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg disabled:opacity-70 transition"
              suppressHydrationWarning
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Don’t have an account?{" "}
            <Link href="/register" className="text-blue-600 font-bold hover:underline">
              Register
            </Link>
          </p>

          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-4 text-sm text-gray-500">or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <button className="w-full border border-gray-300 hover:bg-gray-50 py-3 rounded-lg flex items-center justify-center gap-3 font-medium" suppressHydrationWarning>
            <Image src="/google-logo.svg" alt="Google" width={20} height={20} />
            Continue with Google
          </button>
        {/* RIGHT: Login Form */}
        <div className="w-full lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center lg:text-left">
              Login Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  required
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
                <p className="text-red-600 bg-red-50 px-4 py-3 rounded-lg text-center font-medium">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-3 disabled:opacity-70"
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
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold">
                {step === 1 && "Reset Password"}
                {step === 2 && "Enter OTP"}
                {step === 3 && "New Password"}
              </h3>
            </div>

            {forgotError && <p className="text-red-600 text-center mb-4 bg-red-50 py-2 rounded-lg">{forgotError}</p>}
            {forgotSuccess && <p className="text-green-600 text-center mb-4 flex items-center justify-center gap-2"><CheckCircle className="w-5 h-5" /> {forgotSuccess}</p>}

            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-5">
                <input type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="Your email" className="w-full px-5 py-4 border rounded-xl text-center text-lg" />
                <button onClick={sendOtp} disabled={forgotLoading || !forgotEmail.includes("@")} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70 flex justify-center gap-2">
                  {forgotLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />}
                  {forgotLoading ? "Sending..." : "Send OTP"}
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-5">
                <input type="text" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" maxLength="6" className="w-full px-5 py-4 border rounded-xl text-center text-3xl tracking-widest font-mono" />
                <button onClick={verifyOtp} disabled={forgotLoading || otp.length !== 6} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70">
                  Verify OTP
                </button>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-5">
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" className="w-full px-5 py-4 border rounded-xl" />
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm Password" className="w-full px-5 py-4 border rounded-xl" />
                <button onClick={resetPassword} disabled={forgotLoading || newPassword !== confirmPassword || newPassword.length < 6} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl disabled:opacity-70">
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