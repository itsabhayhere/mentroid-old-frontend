"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setErrorMsg("Please enter both email and password");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const response = await axios.post(
        "https://mentoroid-backend-api.up.railway.app/admin-auth/auth/login",
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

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
      console.error("Login error:", error);
      setErrorMsg(
        error.response?.data?.message ||
          "Something went wrong. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 md:p-16 flex flex-col justify-center items-center text-center relative overflow-hidden min-h-[250px] md:min-h-screen">
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full"></div>
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full"></div>

        <div className="relative z-10 max-w-lg flex flex-col items-center justify-center">
        <div className="flex flex-col items-start text-left">
  <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
    Welcome
    <br />
    to Mentoroid
  </h1>

  <p className="text-base md:text-xl opacity-90 leading-tight mb-8">
    Clarity gives you the blocks & components you need to create a truly
    professional website.
  </p>
</div>

          {/* Image below text */}
          <Image
            src="/assets/mentoroid.png"
            alt="Mentoroid Illustration"
            width={362}
            height={362}
            className="rounded-2xl object-contain"
            priority
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-white p-6 md:p-16 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-8 md:mb-10 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              Login Account
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div className="text-lg md:text-xl font-semibold text-gray-900">
              Login
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {errorMsg && (
              <p className="text-red-500 text-sm text-center">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              } text-white font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Login"
              )}
            </button>

            <div className="text-center mt-5 text-gray-600 text-sm">
              Don’t have an account?{" "}
              <Link
                href="/register"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Register
              </Link>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center space-x-2 mt-6">
              <span className="w-16 h-px bg-gray-300"></span>
              <span className="text-sm text-gray-500">or</span>
              <span className="w-16 h-px bg-gray-300"></span>
            </div>

            {/* Google Login */}
            <button
              type="button"
              className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 md:py-3.5 rounded-lg transition-all duration-200 flex items-center justify-center space-x-3"
            >
              <Image
                src="/google-logo.svg"
                alt="Google logo"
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
