"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";

import { LuApple } from "react-icons/lu";
import { GoZap } from "react-icons/go";
import { LuTarget } from "react-icons/lu";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import axiosInstance from "../../lib/axios";

import { signupSchema } from "@/schemas/auth.schema";
import { useAppContext } from "@/context/appContext";

export default function Signup() {
  const router = useRouter();
  const { setUser } = useAppContext();

  const [seePassword, setSeePassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    contactNo: "",
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    contactNo?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrors({});

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match" });
      toast.error("Passwords do not match");
      return;
    }

    const result = signupSchema.safeParse(formData);

    if (!result.success) {
      const formatted = result.error.format();
      const fieldErrors: any = {};

      if (formatted.name?._errors[0]) {
        fieldErrors.name = formatted.name._errors[0];
        toast.error(formatted.name._errors[0]);
      }

      if (formatted.email?._errors[0]) {
        fieldErrors.email = formatted.email._errors[0];
        toast.error(formatted.email._errors[0]);
      }

      if (formatted.password?._errors[0]) {
        fieldErrors.password = formatted.password._errors[0];
        toast.error(formatted.password._errors[0]);
      }

      if (formatted.contactNo?._errors[0]) {
        fieldErrors.contactNo = formatted.contactNo._errors[0];
        toast.error(formatted.contactNo._errors[0]);
      }

      setErrors(fieldErrors);
      return;
    }

    try {
      const response = await axiosInstance.post("/signup", result.data);
      console.log(response.data);

      setUser(response.data.user);

      toast.success(response.data.message || "Signup successful");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        contactNo: "",
      });

      router.push("/onboarding");

      setErrors({});
    } catch (err: any) {
      const message = err.response?.data?.message || "Something went wrong";

      toast.error(message);
      console.log(message);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-200 via-background to-emerald-200">
      {/* left side */}
      <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-purple-600 via-purple-500 to-secondary overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1606859191214-25806e8e2423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Healthy nutrition"
            fill
            className="object-cover opacity-20"
          />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-lg"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 mx-auto shadow-xl">
              <LuTarget className="w-10 h-10 text-white" />
            </div>
            <h2 className="mb-4 text-white">Start Your Transformation</h2>
            <p className="text-xl text-white/90 mb-10">
              Get personalized nutrition plans based on your unique profile and
              fitness goals powered by AI.
            </p>

            {/* Feature cards */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <GoZap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">AI-Powered Plans</div>
                  <div className="text-white/70 text-sm">
                    Customized to your goals
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <LuApple className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">Smart Nutrition</div>
                  <div className="text-white/70 text-sm">
                    Science-backed meal plans
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}

      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        {/* Background decoration */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full blur-3xl opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md relative"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-10">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              {/* <Sparkles className="w-5 h-5 text-white" /> */}
            </div>
            <span className="text-xl font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DietWell
            </span>
          </Link>

          {/* Title */}
          <div className="mb-8">
            <h1 className="mb-2">Create your account</h1>
            <p className="text-foreground/70">
              Tell us about yourself to get your personalized plan
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="bg-gradient-to-br from-purple-50 to-emerald-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm"
                    required
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-sm">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-white rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm"
                    required
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contactNo" className="block mb-2 text-sm">
                    Phone No.
                  </label>
                  <input
                    id="contactNo"
                    name="contactNo"
                    type="tel"
                    value={formData.contactNo}
                    onChange={handleChange}
                    placeholder="xxxxxxxxxx"
                    className="w-full px-4 py-3 bg-white rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm"
                    required
                  />
                  {errors.contactNo && (
                    <p className="text-red-500 text-sm">{errors.contactNo}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="block mb-2 text-sm">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={seePassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder={seePassword ? "password" : "••••••••"}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setSeePassword(!seePassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {seePassword ? (
                        <FaEyeSlash className="w-5 h-5" />
                      ) : (
                        <FaEye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm">{errors.password}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block mb-2 text-sm"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-white rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent shadow-sm"
                    required
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary via-emerald-600 to-secondary text-white rounded-full hover:shadow-xl hover:scale-105 transition-all shadow-lg"
            >
              Create Account
              <FaArrowRightLong className="w-5 h-5" />
            </button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-foreground/70">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary hover:underline font-medium"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
