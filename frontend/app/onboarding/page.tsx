"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";

import { FaRegUser } from "react-icons/fa";
import { MdArrowBackIos } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import { CiRuler } from "react-icons/ci";
import { LuTarget } from "react-icons/lu";
import { LuTrendingDown } from "react-icons/lu";
import { LuTrendingUp } from "react-icons/lu";
import { LuUtensilsCrossed } from "react-icons/lu";

import { Progress } from "@/components/UI/Progress";
import Card from "@/components/UI/Card";
import { Label } from "@/components/UI/Label";
import { Input } from "@/components/UI/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/UI/Select";
import { GENDER_OPTIONS } from "@/lib/constants";
import Button from "@/components/UI/Button";
import { Textarea } from "@/components/UI/Textarea";
import axiosInstance from "@/lib/axios";
import { useAppContext } from "@/context/appContext";

type FormDataType = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  targetWeight: string;
  goal: string;
  activityLevel: string;
  dietPreference: string;
  allergy: string;
  disease: string;
};

export default function Onboarding() {
  const { setUser } = useAppContext();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const [formData, setFormData] = useState<FormDataType>({
    age: "",
    gender: "",
    height: "",
    weight: "",
    targetWeight: "",
    goal: "",
    activityLevel: "",
    dietPreference: "No Preference",
    allergy: "",
    disease: "",
  });

  const handleChange = (field: keyof FormDataType, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    console.log(formData, ":ss");
    try {
      const res = await axiosInstance.patch("/onboarding", formData);
      console.log(res.data.user, "res in on");
      setUser(res.data.user);

      router.push("/dashboard");
    } catch (error: any) {
      console.error(error);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.age && formData.gender;
      case 2:
        return formData.height && formData.weight;
      case 3:
        return formData.goal && formData.targetWeight && formData.activityLevel;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-background to-purple-50 flex items-center justify-center p-6">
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

      <div className="w-full max-w-2xl relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              {/* <Sparkles className="w-6 h-6 text-white" /> */}
            </div>
            <span className="text-2xl font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DietWell
            </span>
          </div>

          <h1 className="mb-2 text-2xl font-semibold">
            Welcome to Your Health Journey
          </h1>
          <p className="text-foreground/70">
            Let's personalize your experience in just a few steps
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground/70">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-primary">
              {progress.toFixed(0)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </motion.div>
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-gradient-to-br from-white to-emerald-50 border-emerald-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                    <FaRegUser className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="mb-0 text-2xl font-semibold">
                      Basic Information
                    </h2>
                    <p className="text-sm text-foreground/70">
                      Tell us about yourself
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleChange("age", e.target.value)}
                      placeholder="Enter your age"
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                      min="1"
                      max="120"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={formData.gender}
                      onChange={(val) =>
                        setFormData((prev) => ({ ...prev, gender: val }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDER_OPTIONS.map((g) => (
                          <SelectItem key={g} value={g}>
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-gradient-to-br from-white to-purple-50 border-purple-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <CiRuler className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="mb-0 text-2xl font-semibold">
                      Body Metrics
                    </h2>
                    <p className="text-sm text-foreground/70">
                      Your current measurements
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={formData.height}
                      onChange={(e) => handleChange("height", e.target.value)}
                      placeholder="Enter your height"
                      className="bg-white border-purple-200 focus:border-purple-400"
                      required
                      min="50"
                      max="300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Current Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => handleChange("weight", e.target.value)}
                      placeholder="Enter your current weight"
                      className="bg-white border-purple-200 focus:border-purple-400"
                      required
                      min="20"
                      max="500"
                    />
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-gradient-to-br from-white to-orange-50 border-orange-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                    <LuTarget className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="mb-0 text-2xl font-semibold">Your Goals</h2>
                    <p className="text-sm text-foreground/70">
                      What would you like to achieve?
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label>Select Your Goal</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card
                        className={`p-6 cursor-pointer transition-all hover:shadow-md ${
                          formData.goal === "Weight Loss"
                            ? "border-2 border-orange-400 bg-orange-50"
                            : "border-orange-100 hover:border-orange-200"
                        }`}
                        onClick={() => handleChange("goal", "Weight Loss")}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                            <LuTrendingDown className="w-5 h-5 text-white" />
                          </div>
                          <h3 className="mb-0 text-2xl font-semibold">
                            Weight Loss
                          </h3>
                        </div>
                        <p className="text-sm text-foreground/70">
                          Sustainable calorie-deficit plan
                        </p>
                      </Card>

                      <Card
                        className={`p-6 cursor-pointer transition-all hover:shadow-md ${
                          formData.goal === "Muscle Gain"
                            ? "border-2 border-purple-400 bg-purple-50"
                            : "border-orange-100 hover:border-orange-200"
                        }`}
                        onClick={() => handleChange("goal", "Muscle Gain")}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                            <LuTrendingUp className="w-5 h-5 text-white" />
                          </div>
                          <h3 className="mb-0 text-2xl font-semibold">
                            Muscle Gain
                          </h3>
                        </div>
                        <p className="text-sm text-foreground/70">
                          High-protein, calorie-surplus plan
                        </p>
                      </Card>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetWeight">Target Weight (kg)</Label>
                    <Input
                      id="targetWeight"
                      type="number"
                      value={formData.targetWeight}
                      onChange={(e) =>
                        handleChange("targetWeight", e.target.value)
                      }
                      placeholder="Enter your target weight"
                      className="bg-white border-orange-200 focus:border-orange-400"
                      required
                      min="20"
                      max="500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activityLevel">Activity Level</Label>
                    <Select
                      value={formData.activityLevel}
                      onChange={(val) =>
                        setFormData((prev) => ({
                          ...prev,
                          activityLevel: val,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your activity level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sedentary">
                          Sedentary (Little or no exercise)
                        </SelectItem>
                        <SelectItem value="Lightly Active">
                          Lightly Active (1-3 days/week)
                        </SelectItem>
                        <SelectItem value="Moderately Active">
                          Moderately Active (3-5 days/week)
                        </SelectItem>
                        <SelectItem value="Very Active">
                          Very Active (6-7 days/week)
                        </SelectItem>
                        <SelectItem value="Extremely Active">
                          Extremely Active (Athlete level)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-gradient-to-br from-white to-blue-50 border-blue-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <LuUtensilsCrossed className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="mb-0 text-2xl font-semibold">
                      Dietary Preferences
                    </h2>
                    <p className="text-sm text-foreground/70">
                      Optional but helps us personalize better
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="dietPreference">Diet Preference</Label>
                    <Select
                      value={formData.dietPreference}
                      onChange={(val) =>
                        setFormData((prev) => ({
                          ...prev,
                          dietPreference: val,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="No Preference">
                          No Preference
                        </SelectItem>
                        <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                        <SelectItem value="Vegan">Vegan</SelectItem>
                        <SelectItem value="Pescatarian">Pescatarian</SelectItem>
                        <SelectItem value="Keto">Keto</SelectItem>
                        <SelectItem value="Paleo">Paleo</SelectItem>
                        <SelectItem value="Halal">Halal</SelectItem>
                        <SelectItem value="Kosher">Kosher</SelectItem>
                        <SelectItem value="Gluten-Free">Gluten-Free</SelectItem>
                        <SelectItem value="Dairy-Free">Dairy-Free</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="allergies">Allergies</Label>
                    <Textarea
                      id="allergies"
                      value={formData.allergy}
                      onChange={(e) =>
                        handleChange("allergy", e.target.value)
                      }
                      placeholder="List any food allergies (e.g., peanuts, shellfish, lactose)"
                      className="bg-white border-blue-200 focus:border-blue-400 min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diseases">Medical Conditions</Label>
                    <Textarea
                      id="diseases"
                      value={formData.disease}
                      onChange={(e) => handleChange("disease", e.target.value)}
                      placeholder="List any medical conditions (e.g., diabetes, hypertension)"
                      className="bg-white border-blue-200 focus:border-blue-400 min-h-[80px]"
                    />
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-between mt-8"
        >
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="text-lg  border-foreground hover:bg-foreground/5"
          >
            <MdArrowBackIos className="w-4 h-4 mr-2" />
            Back
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={handleNext}
              // disabled={!isStepValid()}
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white"
            >
              Next
              <FaChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white"
            >
              Complete Setup
              <FaCheck className="w-4 h-4 ml-2" />
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
