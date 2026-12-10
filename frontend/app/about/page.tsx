"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

import { LuLightbulb, LuBrain, LuTarget, LuUsers } from "react-icons/lu";
import { FiZap, FiAward, FiShield } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";


const values = [
  {
    icon: LuBrain,
    title: "AI-Driven Intelligence",
    description:
      "Our cutting-edge algorithms analyze your biometrics, lifestyle, and goals to generate nutrition plans that genuinely fit your life — not a generic template.",
    color: "from-purple-400 to-purple-600",
    bg: "from-white to-purple-50",
    border: "border-purple-100",
    text: "text-purple-900",
  },
  {
    icon: FaRegHeart,
    title: "Health First Philosophy",
    description:
      "Every recommendation is grounded in nutritional science. We never chase fads — we build sustainable habits that make your long-term wellbeing the priority.",
    color: "from-rose-400 to-rose-600",
    bg: "from-white to-rose-50",
    border: "border-rose-100",
    text: "text-rose-900",
  },
  {
    icon: FiShield,
    title: "Privacy & Trust",
    description:
      "Your health data is sensitive. We encrypt everything end-to-end and never sell your information. You own your data — always.",
    color: "from-emerald-400 to-emerald-600",
    bg: "from-white to-emerald-50",
    border: "border-emerald-100",
    text: "text-emerald-900",
  },
  {
    icon: LuUsers,
    title: "Community Powered",
    description:
      "10,000+ members share successes, swap recipes, and motivate each other. Real people, real results — and you're never going it alone.",
    color: "from-orange-400 to-orange-600",
    bg: "from-white to-orange-50",
    border: "border-orange-100",
    text: "text-orange-900",
  },
];

const milestones = [
  {
    year: "2021",
    event:
      "Dietwell founded with a vision to democratize personalized nutrition.",
  },
  {
    year: "2022",
    event:
      "Launched beta with 500 early adopters and refined our core AI model.",
  },
  {
    year: "2023",
    event:
      "Crossed 5,000 users and introduced muscle gain plans alongside weight loss.",
  },
  {
    year: "2024",
    event:
      "Reached 10,000 active members and expanded dietary preference support.",
  },
  {
    year: "2025",
    event: "Introduced medical condition-aware planning and allergy filtering.",
  },
];

const team = [
  {
    name: "Dr. Priya Nair",
    role: "Chief Nutritionist",
    bio: "PhD in Clinical Nutrition with 12 years formulating evidence-based diet protocols for hospitals and elite athletes.",
    gradient: "from-emerald-400 to-teal-600",
    initials: "PN",
  },
  {
    name: "Marcus Webb",
    role: "Head of AI Research",
    bio: "Former ML lead at a major health tech company, specializing in personalized recommendation systems and metabolic modeling.",
    gradient: "from-purple-400 to-indigo-600",
    initials: "MW",
  },
  {
    name: "Aisha Okafor",
    role: "Product & UX Director",
    bio: "Designs experiences that make complex nutrition data feel intuitive and empowering for every user, regardless of background.",
    gradient: "from-orange-400 to-pink-500",
    initials: "AO",
  },
];

export default function About() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-background to-purple-50">
        <section className="relative pt-36 pb-24 px-6 overflow-hidden">
          <div className="absolute top-20 right-10 w-80 h-80 bg-gradient-to-br from-emerald-300 to-emerald-500 rounded-full blur-3xl opacity-15" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-gradient-to-br from-purple-300 to-purple-500 rounded-full blur-3xl opacity-15" />
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-20 blur-2xl"
          />

          <div className="max-w-4xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full mb-6 border border-primary/20">
                <LuLightbulb className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground/80">Our Story</span>
              </div>
              <h1 className="text-6xl font-medium mb-6 leading-tight">
                Built by health enthusiasts,{" "}
                <span className="bg-gradient-to-r from-primary via-emerald-500 to-secondary bg-clip-text text-transparent">
                  powered by AI
                </span>
              </h1>
              <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
                Dietwell was born from a simple frustration: generic diet advice
                that ignores the person behind the plate. We built the tool we
                wish had existed for ourselves.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Visual */}
        <section className="px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400"
                alt="Colorful healthy food spread"
                width={400}
                height={400}
                className="w-full h-80 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-emerald-600/60 to-secondary/70" />
              <div className="absolute inset-0 flex items-center justify-center text-center px-8">
                <div>
                  <p className="text-white/90 text-2xl font-medium max-w-2xl leading-relaxed">
                    "Nutrition is not one-size-fits-all. Every body is unique,
                    and every plan should be too."
                  </p>
                  <p className="text-white/70 mt-4 text-sm">
                    — Dietwell Founding Principle
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission + Vision */}
        <section className="py-24 px-6 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-100 to-purple-50 rounded-full blur-3xl opacity-40" />
          <div className="max-w-7xl mx-auto relative">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full mb-5">
                  <LuTarget className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Our Mission
                  </span>
                </div>
                <h2 className="text-4xl font-medium mb-5 leading-tight">
                  Democratizing access to expert-level nutrition
                </h2>
                <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                  A registered dietitian used to be a luxury. We changed that.
                  Dietwell gives everyone access to science-backed, fully
                  personalized meal plans — no appointments, no guesswork, no
                  fluff.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  We combine your physical metrics, dietary restrictions, food
                  preferences, activity levels, and health goals into a single,
                  coherent plan that adapts as you progress.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  {
                    icon: FiZap,
                    label: "Instant personalization",
                    desc: "Your plan is ready in seconds, not weeks.",
                  },
                  {
                    icon: FiAward,
                    label: "Science-backed",
                    desc: "Every recommendation is grounded in peer-reviewed nutrition research.",
                  },
                  {
                    icon: LuBrain,
                    label: "Adaptive AI",
                    desc: "The system learns and refines suggestions as your body and goals evolve.",
                  },
                ].map(({ icon: Icon, label, desc }) => (
                  <div
                    key={label}
                    className="flex gap-4 p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-md">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">
                        {label}
                      </p>
                      <p className="text-foreground/60 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 px-6 bg-gradient-to-br from-emerald-50 to-purple-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-medium mb-4">What we stand for</h2>
              <p className="text-xl text-foreground/70 max-w-xl mx-auto">
                Four principles that guide every decision we make at Dietwell
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map(
                (
                  { icon: Icon, title, description, color, bg, border, text },
                  i,
                ) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className={`bg-gradient-to-br ${bg} p-8 rounded-2xl shadow-lg border ${border} hover:shadow-xl transition-shadow`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-md`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className={`mb-3 ${text}`}>{title}</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      {description}
                    </p>
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 px-6 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-purple-100 to-purple-50 rounded-full blur-3xl opacity-40" />
          <div className="max-w-4xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-medium mb-4">Our journey so far</h2>
              <p className="text-xl text-foreground/70 max-w-xl mx-auto">
                From a small idea to a growing community of health-minded people
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-emerald-300" />
              <div className="space-y-10">
                {milestones.map(({ year, event }, i) => (
                  <motion.div
                    key={year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-8 items-start"
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg z-10 relative">
                        <span className="text-white text-sm font-medium">
                          {year}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 pt-4">
                      <p className="text-foreground/80 leading-relaxed">
                        {event}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 px-6 bg-gradient-to-br from-emerald-50 to-purple-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-medium mb-4">
                The team behind NutriAI
              </h2>
              <p className="text-xl text-foreground/70 max-w-xl mx-auto">
                A small team with a big belief: personalized nutrition changes
                lives
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {team.map(({ name, role, bio, gradient, initials }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-emerald-50"
                >
                  <div
                    className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  >
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40">
                      <span className="text-white text-2xl font-medium">
                        {initials}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-medium mb-1">{name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">
                      {role}
                    </p>
                    <p className="text-foreground/60 text-sm leading-relaxed">
                      {bio}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

         {/* CTA */}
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
              Ready to see what we can do for you?
            </h2>
            <p className="text-xl text-white/85 mb-8">
              Explore our services or start your personalized plan today.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full hover:bg-white/90 transition-all shadow-xl hover:scale-105 font-medium"
              >
                View Services
                <FaArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all border border-white/30"
              >
                Get Started Free
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      </div>
    </>
  );
}
