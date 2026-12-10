"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

import { GoZap } from "react-icons/go";
import { LuBrain } from "react-icons/lu";
import { LuApple } from "react-icons/lu";
import { LuTarget } from "react-icons/lu";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";

export default function LandingPage() {
  return (
    <div className="min-h-screen  bg-gradient-to-br from-emerald-50 via-background to-purple-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1606859191214-25806e8e2423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
              alt="Healthy meal prep"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/95 via-background/90 to-purple-100/80" />
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-20 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-1/3 w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 opacity-20 blur-2xl"
        />

        <div className="relative max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full mb-6 border border-primary/20">
                <LuBrain className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground/80">
                  AI-Powered Nutrition
                </span>
              </div>

              <h1 className="text-7xl font-medium mb-6 leading-tight">
                Your Smart Path to{" "}
                <span className="bg-gradient-to-r from-primary via-emerald-500 to-secondary bg-clip-text text-transparent">
                  Better Health
                </span>
              </h1>
              <p className="text-xl text-foreground/70 mb-8">
                Personalized diet plans tailored to your unique goals, powered
                by advanced AI nutrition science and expert knowledge.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-emerald-600 text-white rounded-full hover:shadow-xl hover:scale-105 transition-all shadow-lg"
                >
                  <GoZap className="w-5 h-5 text-white" />
                  Start Your Journey
                </Link>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-background" />
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-background" />
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-background" />
                  </div>
                  <span>Join 10,000+ users</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-purple-100 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">Powered by AI, Designed for You</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Our intelligent system creates customized nutrition plans based on
              your unique profile
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-emerald-50 p-8 rounded-2xl shadow-lg border border-emerald-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-5 shadow-md">
                {/* <Target className="w-7 h-7 text-white" /> */}
                <LuTarget className="w-7 h-7 text-white" />
              </div>
              <h3 className="mb-3 text-emerald-900">Personalized Plans</h3>
              <p className="text-foreground/70">
                AI-generated meal plans based on your age, weight, height, and
                lifestyle goals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-5 shadow-md">
                <IoMdTrendingDown className="w-7 h-7 text-white" />
              </div>
              <h3 className="mb-3 text-orange-900">Weight Loss Support</h3>
              <p className="text-foreground/70">
                Sustainable calorie-deficit plans designed to help you lose
                weight healthily.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-2xl shadow-lg border border-purple-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-5 shadow-md">
                <IoMdTrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="mb-3 text-purple-900">Muscle Gain Plans</h3>
              <p className="text-foreground/70">
                High-protein, calorie-surplus strategies to build lean muscle
                mass effectively.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-emerald-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-medium bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <p className="text-foreground/70">Active Users</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-medium bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
                50K+
              </div>
              <p className="text-foreground/70">Meal Plans Created</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-medium bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent mb-2">
                95%
              </div>
              <p className="text-foreground/70">Success Rate</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-primary via-emerald-600 to-secondary relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <LuApple className="w-5 h-5 text-white" />
              <span className="text-white">
                Start Your Transformation Today
              </span>
            </div>
            <h2 className="mb-6 text-white">Ready to transform your health?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands who have achieved their goals with AI-powered
              nutrition plans.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full hover:bg-white/90 transition-all shadow-xl hover:scale-105"
            >
              <GoZap className="w-5 h-5 text-primary font-semibold" />
              Create Your Plan
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
