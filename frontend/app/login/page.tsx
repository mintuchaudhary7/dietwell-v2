"use client";

import { useState, useContext } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { FaArrowRightLong } from "react-icons/fa6";
import { LuBrain } from "react-icons/lu";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import { loginSchema } from "@/schemas/auth.schema";
import { useAppContext } from "@/context/appContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(false);
  const { login } = useAppContext();

  const router = useRouter();

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrors({});

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      const fieldErrors: any = {};
      const formatted = result.error.format();

      if (formatted.email?._errors[0]) {
        fieldErrors.email = formatted.email._errors[0];
        toast.error(formatted.email._errors[0]);
      }

      if (formatted.password?._errors[0]) {
        fieldErrors.password = formatted.password._errors[0];
        toast.error(formatted.password._errors[0]);
      }

      setErrors(fieldErrors);
      return;
    }

    try {
      const response = await login({ email, password });
      console.log(response);
      toast.success(response.data.message || "Login Success");
      router.push("/dashboard");
    } catch (err: any) {
      const message = err.response?.data?.message || "Something went wrong";

      toast.error(message);
      console.log(message);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-emerald-200 via-background to-purple-200">
      {/* left side  */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full blur-3xl opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md relative"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"></div>
            <span className="text-xl font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DietWell
            </span>
          </Link>

          {/* Title */}
          <div className="mb-6">
            <h1 className="mb-2 font-bold text-2xl">Welcome back</h1>
            <p className="text-foreground/70">
              Sign in to continue your nutrition journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-white rounded-xl border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
                required
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={seePassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={seePassword ? "password" : "••••••••"}
                  className="w-full px-4 py-3 bg-white rounded-xl border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm"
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
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-emerald-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all shadow-md"
            >
              Sign In
              <FaArrowRightLong className="w-5 h-5" />
            </button>
          </form>

          <p className="mt-8 text-center text-foreground/70">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-primary hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>
      {/* right side */}

      <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-primary via-emerald-600 to-secondary overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581122583802-9e2afdc5ab7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Fitness lifestyle"
            fill
            className="object-cover opacity-20"
          />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-lg"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 mx-auto shadow-xl">
              <LuBrain className="w-10 h-10 text-white" />
            </div>
            <h2 className="mb-4 text-white">Track Your Progress</h2>
            <p className="text-xl text-white/90 mb-8">
              Monitor your nutrition goals and see real results with AI-powered
              insights and personalized recommendations.
            </p>
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-medium text-white mb-1">10K+</div>
                <div className="text-white/80 text-sm">Active Users</div>
              </div>
              <div className="w-px h-12 bg-white/30" />
              <div className="text-center">
                <div className="text-3xl font-medium text-white mb-1">95%</div>
                <div className="text-white/80 text-sm">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
