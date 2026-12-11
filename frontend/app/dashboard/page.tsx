"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { LuActivity } from "react-icons/lu";
import { LuTarget } from "react-icons/lu";
import { FaFireFlameCurved } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { LuTrendingDown } from "react-icons/lu";
import { LuTrendingUp } from "react-icons/lu";
import { FaChevronRight } from "react-icons/fa";
import { FiZap } from "react-icons/fi";

import { useAppContext } from "@/context/appContext";
import Card from "@/components/UI/Card";
import StatCard from "@/components/UI/StatCard";
import WeightLoss from "@/components/WeightLoss";
import WeightGain from "@/components/WeightGain";

export default function Dashboard() {
  const { user, fetchUser } = useAppContext();
  useEffect(() => {
    fetchUser();
  }, []);
  if (!user) return null;

  // const profile = {
  //   name: user.name || "UserName",
  //   email: user.email || "name@example.com",
  //   age: user.age || 12,
  //   gender: user.gender || "N/A",
  //   height: user.height || 100,
  //   weight: user.weight ? `${user.weight} kg` : "N/A",
  //   targetWeight: user.targetWeight || 0,
  //   activityLevel: user.activityLevel || "N/A",
  //   bmi: user.BMR || 0,
  //   allergy: user.allergy || "N/A",
  //   dietPreference: user.dietPreference || "N/A",
  //   disease: user.disease || "N/A",
  //   goal: user.goal || null,
  // };

  const profile = {
    name: user.name ?? "User Name",
    email: user.email ?? "name@example.com",

    age: user.age ? `${user.age} years` : "N/A",
    gender: user.gender ?? "N/A",

    height: user.height ? `${user.height} cm` : "N/A",
    weight: user.weight ? `${user.weight} kg` : "N/A",
    targetWeight: user.targetWeight ? `${user.targetWeight} kg` : "N/A",

    activityLevel: user.activityLevel ?? "N/A",

    bmr: user.BMR ? `${Math.round(user.BMR)} kcal/day` : "N/A",

    allergy: user.allergy ?? "None",
    dietPreference: user.dietPreference ?? "Not specified",
    disease: user.disease ?? "None",

    goal: user.goal ?? "Not set",
  };

  console.log(profile, "jd");

  // const [selectedGoal, setSelectedGoal] = useState<"loss" | "gain" | null>(
  //   null,
  // );
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-background to-purple-50">
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-1/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-10 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 opacity-10 blur-3xl pointer-events-none"
      />
      <div className="max-w-7xl mx-auto pt-20 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-2xl font-semibold">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {profile?.name}
            </span>
            !
          </h1>
          <p className="text-foreground/70">
            Let's continue your journey to better health
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <StatCard
              title="Current Weight"
              value={profile?.weight || "N/A"}
              icon={<LuActivity className="text-white w-6 h-6" />}
              containerClass="bg-gradient-to-br from-white to-emerald-50 border-emerald-100"
              iconClass="bg-gradient-to-br from-emerald-400 to-emerald-600"
              textClass="text-emerald-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <StatCard
              title="Target Weight"
              value={profile?.targetWeight}
              icon={<LuTarget className="text-white w-6 h-6" />}
              containerClass="bg-gradient-to-br from-white to-purple-50 border-purple-100"
              iconClass="bg-gradient-to-br from-purple-400 to-purple-600"
              textClass="text-purple-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <StatCard
              title="BMR"
              value={profile?.bmr}
              icon={<FaFireFlameCurved className="w-6 h-6 text-white" />}
              containerClass="bg-gradient-to-br from-white to-orange-50 border-orange-100"
              iconClass="bg-gradient-to-br from-orange-400 to-orange-600"
              textClass="text-orange-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <StatCard
              title="Daily Calorie"
              value="2100"
              icon={<SlCalender className="w-6 h-6 text-white" />}
              containerClass="bg-gradient-to-br from-white to-blue-50 border-blue-100"
              iconClass="bg-gradient-to-br from-blue-400 to-blue-600"
              textClass="text-blue-700"
            />
          </motion.div>
        </div>

        {/* {!selectedGoal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="mb-4 text-2xl font-semibold">Choose Your Goal</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card
                className="p-8 bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:shadow-xl transition-all cursor-pointer group hover:scale-[1.02]"
                onClick={() => setSelectedGoal("loss")}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">
                    <LuTrendingDown className="w-8 h-8 text-white" />
                  </div>
                  <FaChevronRight className="w-6 h-6 text-orange-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="mb-2 text-orange-900">Weight Loss</h3>
                <p className="text-foreground/70 mb-4">
                  Sustainable calorie-deficit plan designed to help you lose
                  weight healthily while maintaining muscle mass.
                </p>
                <div className="flex items-center gap-2 text-sm text-orange-600">
                  <FiZap className="w-4 h-4" />

                  <span>Generate personalized plan</span>
                </div>
              </Card>

              <Card
                className="p-8 bg-gradient-to-br from-white to-purple-50 border-purple-200 hover:shadow-xl transition-all cursor-pointer group hover:scale-[1.02]"
                onClick={() => setSelectedGoal("gain")}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg">
                    <LuTrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <FaChevronRight className="w-6 h-6 text-purple-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="mb-2 text-purple-900">Muscle Gain</h3>
                <p className="text-foreground/70 mb-4">
                  High-protein, calorie-surplus strategy to build lean muscle
                  mass effectively with optimal nutrition.
                </p>
                <div className="flex items-center gap-2 text-sm text-purple-600">
                  <FiZap className="w-4 h-4" />
                  <span>Generate personalized plan</span>
                </div>
              </Card>
            </div>
          </motion.div>
        )} */}

        {profile.goal === "Weight Loss" ? (
          <WeightLoss />
        ) : profile.goal === "Weight Gain" ? (
          <WeightGain />
        ) : (
          <div className="text-center p-8">
            <h2 className="text-xl font-semibold">Choose Your Goal</h2>
            <p className="text-foreground/70">
              Please complete your profile and select a fitness goal.
            </p>
            <Link href="/profile" className="text-primary underline">
              Complete Profile
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
