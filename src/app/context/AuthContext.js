"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "../../lib/axios";
import Cookies from "js-cookie";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // initial loading

  const fetchUser = async () => {
    try {
      setLoading(true);

      // Fetch user from /me endpoint
      const meRes = await api.get("/user/auth/me");
      const userData = meRes.data.user;

      // Fetch profile (optional)
      let profileData = {};
      try {
        const profileRes = await api.get("/user/profile/get");
        profileData = profileRes.data.profile || {};
      } catch (err) {
        console.log("No profile yet or error fetching profile:", err.message);
      }

      // Merge user + profile
      setUser({
        ...userData,
        ...profileData,
      });
    } catch (err) {
      console.log("Not logged in or token expired:", err.response?.data || err.message);
      setUser(null);
      Cookies.remove("user"); // cleanup
    } finally {
      setLoading(false);
    }
  };

  // On mount → check if user is already logged in
  useEffect(() => {
    fetchUser();
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const res = await api.post("/user/auth/login", { email, password });
      
      // Success → refetch user with new session
      await fetchUser();

      return res.data;
    } catch (error) {
      throw error; // Let LoginPage handle error message
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await api.post("/user/auth/logout");
    } catch (err) {
      console.log("Logout API failed (maybe already logged out)");
    } finally {
      setUser(null);
      Cookies.remove("user");
      window.location.href = "/login"; // hard redirect (best for logout)
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refetch: fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
