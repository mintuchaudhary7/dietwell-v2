"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { FaArrowLeft } from "react-icons/fa";
import { FaSave } from "react-icons/fa";

import { useAppContext, User } from "@/context/appContext";
import Button from "@/components/UI/Button";
import Card from "@/components/UI/Card";
import { Label } from "@/components/UI/Label";
import { Input } from "@/components/UI/Input";
import { Textarea } from "@/components/UI/Textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/UI/Select";
import axiosInstance from "@/lib/axios";
import { toast } from "react-toastify";
import { GENDER_OPTIONS, ACTIVITY_LEVEL_OPTIONS } from "@/lib/constants";

type UpdateProfile = {
  name: string;
  age: number;
  gender: string;
  weight: number;
  targetWeight: number;
  height: number;
  activityLevel: string;
  dietPreference: string;
  allergy: string;
  contactNo: string;
  disease: string;
  goal: string;
};

export default function UpdateProfile() {
  const { user, fetchUser } = useAppContext() as {
    user: User | null;
    fetchUser: () => Promise<void>;
  };

  const router = useRouter();

  const [updating, setUpdating] = useState(false);
  const [form, setForm] = useState<UpdateProfile>({
    name: "",
    age: 0,
    gender: "",
    weight: 0,
    targetWeight: 0,
    height: 0,
    activityLevel: "",
    dietPreference: "",
    allergy: "",
    contactNo: "",
    disease: "",
    goal: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name ?? "",
        age: user.age ?? 0,
        gender: user.gender ?? "",
        weight: user.weight ?? 0,
        targetWeight: user.targetWeight ?? 0,
        height: user.height ?? 0,
        activityLevel: user.activityLevel ?? "N/A",
        dietPreference: user.dietPreference ?? "N/A",
        allergy: user.allergy ?? "N/A",
        contactNo: user.contactNo ?? "N/A",
        disease: user.disease ?? "N/A",
        goal: user.goal ?? "N/A",
      });
    }
  }, [user]);

  if (!user) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        e.target.type === "number" ? (value === "" ? 0 : Number(value)) : value,
    }));
  };

  const updateProfileHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUpdating(true);
    try {
      console.log(form, "here");
      const res = await axiosInstance.patch("profile", form);
      console.log(res);
      if (res.status == 200) {
        toast.success(res.data?.message || "Profile updated successfully");
        router.push("/dashboard");
      }
    } catch (error: any) {
      console.log(error);
      const message = error?.response?.data?.message || "Something went wrong";

      toast.error(message);
    } finally {
      setUpdating(false);
    }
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
          onClick={() => router.push("/profile")}
          className="mb-6 text-foreground/70 hover:text-foreground"
        >
          <FaArrowLeft className="w-4 h-4 mr-2" />
          Back to Profile
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-2xl font-semibold">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Edit Profile
            </span>
          </h1>
        </motion.div>

        <form onSubmit={updateProfileHandler}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-8 bg-gradient-to-br from-white to-emerald-50 border-emerald-100 mb-8">
              <h2 className="mb-6 text-2xl font-semibold">
                Personal Information
              </h2>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={form?.name}
                      onChange={handleChange}
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      value={form?.age}
                      onChange={handleChange}
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                      min="1"
                      max="120"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={form?.gender}
                      onChange={(val) =>
                        setForm((prev) => ({ ...prev, gender: val }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Gender" />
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

                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      name="height"
                      type="number"
                      value={form?.height}
                      onChange={handleChange}
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                      min="50"
                      max="300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Current Weight (kg)</Label>
                    <Input
                      id="weight"
                      name="weight"
                      type="number"
                      value={form?.weight}
                      onChange={handleChange}
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                      min="20"
                      max="500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetWeight">Target Weight (kg)</Label>
                    <Input
                      id="targetWeight"
                      name="targetWeight"
                      type="number"
                      value={form?.targetWeight}
                      onChange={handleChange}
                      className="bg-white border-emerald-200 focus:border-emerald-400"
                      required
                      min="20"
                      max="500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activityLevel">Activity Level</Label>
                    <Select
                      value={form?.activityLevel}
                      onChange={(val) =>
                        setForm((prev) => ({ ...prev, activityLevel: val }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Activity Level" />
                      </SelectTrigger>

                      <SelectContent>
                        {ACTIVITY_LEVEL_OPTIONS.map((a) => (
                          <SelectItem key={a} value={a}>
                            {a}
                          </SelectItem>
                        ))}
                      </SelectContent>

                      {/* <SelectContent>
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
                      </SelectContent> */}
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goal">Goal</Label>
                    <Select
                      value={form?.goal}
                      onChange={(val) =>
                        setForm((prev) => ({ ...prev, goal: val }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Your Goal" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Weight Loss">Weight Loss</SelectItem>
                        <SelectItem value="Weight Gain">Weight Loss</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Card className="p-8 bg-gradient-to-br from-white to-purple-50 border-purple-100 mb-6">
              <h2 className="mb-6 text-2xl font-semibold">
                Health & Dietary Information
              </h2>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="dietPreference">Diet Preference</Label>
                  <Select
                    value={form?.dietPreference}
                    onChange={(val) =>
                      setForm((prev) => ({ ...prev, dietPreference: val }))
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
                  <Label htmlFor="allergy">Allergies</Label>
                  <Textarea
                    id="allergy"
                    name="allergy"
                    value={form?.allergy}
                    onChange={handleChange}
                    placeholder="List any food allergies (e.g., peanuts, shellfish, lactose)"
                    className="bg-white border-purple-200 focus:border-purple-400 min-h-[100px]"
                  />
                  <p className="text-sm text-foreground/60">
                    Separate multiple allergies with commas
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="diseases">Medical Conditions</Label>
                  <Textarea
                    id="diseases"
                    name="disease"
                    value={form?.disease}
                    onChange={handleChange}
                    placeholder="List any medical conditions (e.g., diabetes, hypertension, thyroid)"
                    className="bg-white border-purple-200 focus:border-purple-400 min-h-[100px]"
                  />
                  <p className="text-sm text-foreground/60">
                    This helps us create a safer, personalized diet plan for you
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center gap-4 justify-end"
          >
            <Button
              type="submit"
              disabled={updating}
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white"
            >
              <FaSave className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
