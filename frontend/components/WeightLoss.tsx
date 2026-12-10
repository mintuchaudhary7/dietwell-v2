"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Card from "./UI/Card";
import { Progress } from "./UI/Progress";

export default function WeightLoss() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="mb-2 text-2xl font-semibold">
              Your AI-Generated{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Weight Loss
              </span>{" "}
              Plan
            </h2>

            <p className="text-foreground/70">
              Personalized nutrition plan based on your profile
            </p>
          </div>
        </div>

        <Card className=" p-6 mb-6 bg-gradient-to-br from-white to-emerald-50 border-emerald-100">
          <h3 className="mb-4 text-xl font-medium text-emerald-900">
            Daily Nutrition Target
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-blue-600" />
                <p className="text-sm text-foreground/60">Calories</p>
              </div>
              <p className="text-3xl font-medium text-blue-700">2100</p>
              <Progress value={85} className="mt-2 h-2" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-red-400 to-red-600" />
                <p className="text-sm text-foreground/60">Protein</p>
              </div>
              <p className="text-3xl font-medium text-red-700">2600</p>
              <Progress value={90} className="mt-2 h-2" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-400 to-orange-600" />
                <p className="text-sm text-foreground/60">Carbs</p>
              </div>
              <p className="text-3xl font-medium text-orange-700">2600</p>
              <Progress value={75} className="mt-2 h-2" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500" />
                <p className="text-sm text-foreground/60">Fats</p>
              </div>
              <p className="text-3xl font-medium text-yellow-700">2600</p>
              <Progress value={80} className="mt-2 h-2" />
            </div>
          </div>

          {/* to be developed further once the design and UX is decided  */}
        </Card>
      </motion.div>
    </div>
  );
}
