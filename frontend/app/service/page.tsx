"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { LuBrain, LuApple, LuSalad, LuFlame, LuDumbbell } from "react-icons/lu";
import { FaRegClock, FaCheck, FaArrowRight } from "react-icons/fa";
import { FiBarChart2, FiZap } from "react-icons/fi";
import { IoMdTrendingDown, IoMdTrendingUp } from "react-icons/io";

const weightLossFeatures = [
  "AI-crafted calorie-deficit meal plans",
  "Macro-balanced breakdowns for every meal",
  "Weekly plan refresh based on progress",
  "Allergy & intolerance filtering",
  "Supports keto, vegan, and Mediterranean styles",
  "BMI & target weight progress tracking",
];

const muscleGainFeatures = [
  "High-protein meal plans tailored to your frame",
  "Pre & post-workout nutrition timing",
  "Calorie-surplus calculations from your metrics",
  "Supports bulking, lean bulk, and recomp phases",
  "Supplement-aware meal scheduling",
  "Strength-progress aligned nutrition updates",
];

function isLoggedIn() {
  return localStorage.getItem("nutriai_loggedin") === "true";
}

const sharedBenefits = [
  {
    icon: LuBrain,
    label: "Personalized by AI",
    desc: "Your age, gender, height, weight, and goals shape every meal.",
  },
  {
    icon: FaRegClock,
    label: "Ready in seconds",
    desc: "No waiting — your plan generates instantly after onboarding.",
  },
  {
    icon: FiBarChart2,
    label: "Progress-aware",
    desc: "Plans evolve as your body and goals change over time.",
  },
  {
    icon: LuApple,
    label: "Food you enjoy",
    desc: "Diet preferences and dislikes filter out meals you won't eat.",
  },
];

export default function Service() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-background to-purple-50">
        {/* Hero */}
        <section className="relative pt-36 pb-20 px-6 overflow-hidden">
          <div className="absolute top-10 right-10 w-80 h-80 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full blur-3xl opacity-10" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-gradient-to-br from-purple-300 to-purple-500 rounded-full blur-3xl opacity-10" />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-1/3 w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-15 blur-2xl"
          />

          <div className="max-w-4xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full mb-6 border border-primary/20">
                <LuSalad className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground/80">
                  Choose Your Path
                </span>
              </div>
              <h1 className="text-6xl font-medium mb-6 leading-tight">
                Two goals.{" "}
                <span className="bg-gradient-to-r from-orange-500 via-primary to-secondary bg-clip-text text-transparent">
                  One intelligent platform.
                </span>
              </h1>
              <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
                Whether you want to shed excess weight or pack on lean muscle,
                Dietwell builds a hyper-personalized plan around your body,
                lifestyle, and preferences.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Service Cards */}
        <section className="px-6 pb-28">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <ServiceCard type="loss" />
              <ServiceCard type="gain" />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center text-sm text-foreground/50 mt-8"
            >
              {isLoggedIn()
                ? "You're signed in — clicking a plan takes you straight to your dashboard."
                : "Not sure which plan is right for you? Sign up and set your goal during onboarding."}
            </motion.p>
          </div>
        </section>

        {/* Shared Benefits */}
        <section className="py-24 px-6 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-purple-100 to-purple-50 rounded-full blur-3xl opacity-50" />
          <div className="max-w-7xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <h2 className="text-4xl font-medium mb-4">
                Every plan comes with
              </h2>
              <p className="text-xl text-foreground/70 max-w-lg mx-auto">
                Shared features baked into both weight loss and muscle gain
                programs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {sharedBenefits.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="font-medium mb-2">{label}</h4>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-28 px-6 bg-gradient-to-br from-primary via-emerald-600 to-secondary relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="max-w-3xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-medium mb-5 text-white">
                Your transformation starts today
              </h2>
              <p className="text-xl text-white/85 mb-8">
                Sign up free, complete your profile, and your personalized plan
                is ready in minutes.
              </p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full hover:bg-white/90 transition-all shadow-xl hover:scale-105 font-medium"
                >
                  <FiZap className="w-5 h-5" />
                  Create Free Account
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all border border-white/30"
                >
                  Learn About Us
                  <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}

interface ServiceCardProps {
  type: "loss" | "gain";
}

function ServiceCard({ type }: ServiceCardProps) {
  const router = useRouter();
  const isLoss = type === "loss";

  const config = isLoss
    ? {
        gradient: "from-orange-400 via-amber-500 to-orange-600",
        lightBg: "from-orange-50 to-amber-50",
        border: "border-orange-200",
        iconBg: "from-orange-400 to-orange-600",
        badgeBg: "bg-orange-100 text-orange-700",
        accentText: "text-orange-600",
        checkColor: "text-orange-500",
        shadowHover: "hover:shadow-orange-100",
        Icon: IoMdTrendingDown,
        AltIcon: LuFlame,
        badge: "Most Popular",
        title: "Weight Loss Plan",
        subtitle: "Shed fat, keep muscle",
        description:
          "A science-backed calorie-deficit approach that burns fat without sacrificing energy or nutrition. Sustainable, not starvation.",
        features: weightLossFeatures,
        cta: "Start Losing Weight",
        stat1: { value: "95%", label: "success rate" },
        stat2: { value: "8 kg", label: "avg loss in 3 months" },
      }
    : {
        gradient: "from-purple-500 via-violet-500 to-indigo-600",
        lightBg: "from-purple-50 to-indigo-50",
        border: "border-purple-200",
        iconBg: "from-purple-400 to-purple-600",
        badgeBg: "bg-purple-100 text-purple-700",
        accentText: "text-purple-600",
        checkColor: "text-purple-500",
        shadowHover: "hover:shadow-purple-100",
        Icon: IoMdTrendingUp,
        AltIcon: LuDumbbell,
        badge: "Power Builder",
        title: "Muscle Gain Plan",
        subtitle: "Build lean mass, amplify strength",
        description:
          "A protein-forward, calorie-surplus strategy engineered for muscle growth — timed, optimized, and adapted to your body composition.",
        features: muscleGainFeatures,
        cta: "Start Building Muscle",
        stat1: { value: "12 kg", label: "avg gain in 6 months" },
        stat2: { value: "3×", label: "faster than average" },
      };

  function handleCta() {
    if (isLoggedIn()) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: isLoss ? 0 : 0.15 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className={`relative bg-gradient-to-br ${config.lightBg} rounded-3xl border ${config.border} shadow-xl ${config.shadowHover} hover:shadow-2xl transition-all overflow-hidden`}
    >
      {/* Top gradient bar */}
      <div className={`h-2 bg-gradient-to-r ${config.gradient}`} />

      <div className="p-8">
        {/* Badge */}
        <div className="flex items-center justify-between mb-6">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${config.badgeBg}`}
          >
            <config.AltIcon className="w-3.5 h-3.5" />
            {config.badge}
          </span>
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${config.iconBg} flex items-center justify-center shadow-lg`}
          >
            <config.Icon className="w-7 h-7 text-white" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-medium mb-1">{config.title}</h3>
        <p className={`text-sm font-medium ${config.accentText} mb-4`}>
          {config.subtitle}
        </p>
        <p className="text-foreground/70 leading-relaxed mb-6">
          {config.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-7">
          <div
            className={`p-4 rounded-2xl bg-white/70 border ${config.border} text-center`}
          >
            <div className={`text-2xl font-medium ${config.accentText}`}>
              {config.stat1.value}
            </div>
            <div className="text-xs text-foreground/60 mt-0.5">
              {config.stat1.label}
            </div>
          </div>
          <div
            className={`p-4 rounded-2xl bg-white/70 border ${config.border} text-center`}
          >
            <div className={`text-2xl font-medium ${config.accentText}`}>
              {config.stat2.value}
            </div>
            <div className="text-xs text-foreground/60 mt-0.5">
              {config.stat2.label}
            </div>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {config.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <FaCheck
                className={`w-4 h-4 ${config.checkColor} flex-shrink-0 mt-0.5`}
              />
              <span className="text-sm text-foreground/75">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          onClick={handleCta}
          className={`w-full py-4 rounded-2xl bg-gradient-to-r ${config.gradient} text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:scale-[1.02] transition-all shadow-md`}
        >
          <FiZap className="w-5 h-5" />
          {config.cta}
          <FaArrowRight className="w-4 h-4 ml-1" />
        </button>

        <p className="text-center text-xs text-foreground/50 mt-3">
          {isLoggedIn()
            ? "Takes you to your dashboard"
            : "Free to start — no credit card required"}
        </p>
      </div>
    </motion.div>
  );
}
