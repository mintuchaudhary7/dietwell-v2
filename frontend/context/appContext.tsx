"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";

export type Role = "USER" | "ADMIN" | "DIETITIAN";

export type User = {
  _id: string;
  name: string;
  email: string;
  contactNo: string;
  role: Role;

  age?: number;
  height?: number;
  weight?: number;
  targetWeight?: number;
  gender?: string;
  dietPreference?: string;
  activityLevel?: string;
  BMR?: number;
  allergy?: string;
  disease?: string;
  goal?: string;
};

// 🔥 Context Type
type AppContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  fetchUser: () => Promise<void>;
  loading: boolean;
  login: (data: { email: string; password: string }) => Promise<any>;
  logout: () => Promise<void>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
};

export const AppContext = createContext<AppContextType | null>(null);

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (data: { email: string; password: string }) => {
    const response = await axiosInstance.post("/login", data);

    setUser(response.data.user);
   // localStorage.setItem("role", response.data.user.role);

    return response;
  };

  const logout = async () => {
    try {
      console.log("hhhere");
      const res = await axiosInstance.post("/logout");
      console.log(res, "logout");
    } catch (err) {
      console.log(err);
    } finally {
      setUser(null);
      // localStorage.removeItem("role");
      window.location.href = "/";
    }
  };

  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get("/profile");
      console.log(res, "here");
      setUser(res.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  console.log(user, "fjkjuser");

  const value: AppContextType = {
    user,
    setUser,
    fetchUser,
    loading,
    login,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppProvider;
