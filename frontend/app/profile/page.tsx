"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { FaArrowLeft } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { CiCalendar, CiRuler } from "react-icons/ci";
import { LuActivity, LuShieldAlert, LuTarget, LuWeight } from "react-icons/lu";
import { LuTrendingUp } from "react-icons/lu";
import { GoGoal } from "react-icons/go";
import { LuUtensilsCrossed } from "react-icons/lu";

import Button from "@/components/UI/Button";
import Card from "@/components/UI/Card";
import { useAppContext } from "@/context/appContext";
import InfoChip from "@/components/UI/InfoChip";
import { IoAlertCircleOutline } from "react-icons/io5";

export default function Profile() {
  const router = useRouter();
  const { user } = useAppContext();
  if (!user) return null;

  console.log(user);

  const userData = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    age: 28,
    gender: "Male",
    height: 175,
    weight: 75,
    targetWeight: 70,
    bmi: 24.5,
    activityLevel: "Moderately Active",
    goal: "Weight Loss",
    joinDate: "January 15, 2026",
  };

  const profile = {
    name: user.name,
    email: user.email,
    age: user.age || 0,
    gender: user.gender || "N/A",
    height: user.height || 0,
    weight: user.weight || 0,
    targetWeight: user.targetWeight || 0,
    activityLevel: user.activityLevel || "N/A",
    bmi: user.BMR || 0,
    allergy: user.allergy || "N/A",
    dietPreference: user.dietPreference || "N/A",
    disease: user.disease || "N/A",
    goal: user.goal || "N/A",
  };

  const handleBackToDashboard = () => {
    router.push("/dashboard");
  };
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

      <div className="max-w-6xl mx-auto pt-20 pb-6 px-8">
        <Button
          variant="ghost"
          onClick={handleBackToDashboard}
          className="mb-6 text-foreground/70 hover:text-foreground"
        >
          <FaArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-2xl font-semibold">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Profile
            </span>
          </h1>
          <p className="text-foreground/70">
            Manage your personal information and health metrics
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="p-8 bg-gradient-to-br from-white to-emerald-50 border-emerald-100 mb-6">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg">
                  <FaRegUser className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-semibold">
                    {profile?.name}
                  </h2>
                  <p className="text-foreground/60">{profile.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="px-3 py-1 bg-gradient-to-r from-primary to-secondary rounded-full">
                      <span className="text-sm text-white">
                        {profile?.goal}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => router.push("/update-profile")}
                className="border-emerald-200 hover:bg-emerald-50"
              >
                <FaRegEdit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>

            {/* later we have to map the data and use custom infochip which is already created */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <MdOutlineMailOutline className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Email</p>
                    <p className="font-medium">{userData.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                    <LuWeight className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Current Weight</p>
                    <p className="font-medium">{userData.weight} kg</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <CiCalendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Age</p>
                    <p className="font-medium">{userData.age} years</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                    <FaRegUser className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Gender</p>
                    <p className="font-medium">{userData.gender}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
                    <LuTrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Activity Level</p>
                    <p className="font-medium">{userData.activityLevel}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                    <CiRuler className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Height</p>
                    <p className="font-medium">{userData.height} cm</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                    <LuWeight className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Current Weight</p>
                    <p className="font-medium">{userData.weight} kg</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <LuTarget className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Target Weight</p>
                    <p className="font-medium">{userData.targetWeight} kg</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                    <LuActivity className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">BMI</p>
                    <p className="font-medium">{userData.bmi}</p>
                  </div>
                </div>
              </div>
            </div> */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* LEFT */}
              <div className="space-y-4">
                <InfoChip
                  icon={LuWeight}
                  label="Current Weight"
                  value={profile.weight}
                  unit="kg"
                  gradient="bg-gradient-to-br from-orange-400 to-orange-600"
                />

                <InfoChip
                  icon={GoGoal}
                  label="Goal"
                  value={profile.goal}
                  gradient="bg-gradient-to-br from-purple-400 to-purple-600"
                />

                <InfoChip
                  icon={CiCalendar}
                  label="Age"
                  value={profile.age}
                  unit="years"
                  gradient="bg-gradient-to-br from-blue-400 to-blue-600"
                />

                <InfoChip
                  icon={FaRegUser}
                  label="Gender"
                  value={profile.gender}
                  gradient="bg-gradient-to-br from-pink-400 to-pink-600"
                />
              </div>

              {/* RIGHT */}
              <div className="space-y-4">
                <InfoChip
                  icon={LuTarget}
                  label="Target Weight"
                  value={profile.targetWeight}
                  unit="kg"
                  gradient="bg-gradient-to-br from-purple-400 to-purple-600"
                />

                <InfoChip
                  icon={LuActivity}
                  label="BMR"
                  value={profile.bmi}
                  gradient="bg-gradient-to-br from-red-400 to-red-600"
                />

                <InfoChip
                  icon={CiRuler}
                  label="Height"
                  value={profile.height}
                  unit="cm"
                  gradient="bg-gradient-to-br from-emerald-400 to-emerald-600"
                />

                <InfoChip
                  icon={LuTrendingUp}
                  label="Activity Level"
                  value={profile.activityLevel}
                  gradient="bg-gradient-to-br from-indigo-400 to-indigo-600"
                />

                {/* <InfoChip
                  icon={FaRegHeart}
                  label="Allergy"
                  value={profile.allergy}
                  gradient="bg-gradient-to-br from-pink-400 to-pink-600"
                /> */}

                {/* <InfoChip
                  icon={LuTarget}
                  label="Diet Preference"
                  value={profile.dietPreference}
                  gradient="bg-gradient-to-br from-purple-400 to-purple-600"
                /> */}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 bg-gradient-to-br from-white to-purple-50 border-purple-100 mb-6">
            <h2 className="mb-6 text-2xl font-semibold">
              Health & Dietary Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-purple-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <LuUtensilsCrossed className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground/60">Diet Preference</p>
                  <p className="font-medium">
                    {profile.dietPreference || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-purple-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                  <LuShieldAlert className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground/60">Allergies</p>
                  <p className="font-medium">
                    {profile?.allergy || "None reported"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-purple-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center flex-shrink-0">
                  <IoAlertCircleOutline className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground/60">
                    Medical Conditions
                  </p>
                  <p className="font-medium">
                    {profile?.disease || "None reported"}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="p-8 bg-gradient-to-br from-primary via-emerald-600 to-secondary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                  <FaRegHeart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="mb-2 text-white">Your Health Journey</h3>
                  <p className="text-white/90 mb-4">
                    You joined DietWell on {userData.joinDate}. Keep up the
                    great work towards your health goals! Your dedication and
                    consistency are the keys to success.
                  </p>
                  <Button
                    variant="secondary"
                    className="bg-white hover:bg-white/90 text-foreground/70"
                  >
                    View Progress
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
