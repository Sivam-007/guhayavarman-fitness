"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dumbbell,
  HeartPulse,
  ShieldCheck,
  Salad,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Certified Trainers",
    description:
      "Train under experienced fitness professionals focused on safe and effective results.",
  },
  {
    icon: HeartPulse,
    title: "Personalized Programs",
    description:
      "Workout plans tailored for fat loss, strength, muscle gain and overall fitness.",
  },
  {
    icon: ShieldCheck,
    title: "Modern Equipment",
    description:
      "Train with quality equipment in a clean and motivating environment.",
  },
  {
    icon: Salad,
    title: "Nutrition Guidance",
    description:
      "Get practical nutrition advice that supports your fitness journey.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#050706] py-24 px-6 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="relative"
          >
            <Image
              src="/about-gym.jpg"
              alt="Gym"
              width={700}
              height={800}
              className="rounded-3xl object-cover shadow-2xl"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-lg px-5 py-4">
              <p className="text-green-400 font-bold text-lg">
                Trusted Fitness Community
              </p>

              <p className="text-white/70 text-sm">
                Helping members become stronger every day.
              </p>
            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity:0,x:40 }}
            whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }}
            transition={{ duration:.6 }}
          >

            <p className="uppercase tracking-[5px] text-green-400 font-semibold mb-3">
              About Us
            </p>

            <h2 className="text-5xl font-bold leading-tight text-white">
              More Than A Gym.
              <br />
              <span className="text-green-400">
                A Complete Fitness Experience.
              </span>
            </h2>

            <p className="mt-8 text-white/70 leading-8 text-lg">
              Guhayavarman Fitness is dedicated to helping individuals achieve
              lasting transformations through expert coaching, structured
              training, and personalized fitness programs. Whether your goal is
              fat loss, muscle building, improved strength, or a healthier
              lifestyle, our team is committed to guiding you every step of the
              way.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mt-10">

              {features.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:border-green-400 transition duration-300 hover:-translate-y-1"
                  >

                    <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4">

                      <Icon className="text-green-400"/>

                    </div>

                    <h3 className="text-white font-semibold text-lg">
                      {item.title}
                    </h3>

                    <p className="text-white/60 text-sm mt-3 leading-6">
                      {item.description}
                    </p>

                  </div>

                );

              })}

            </div>

            <a
              href="#programs"
              className="inline-flex items-center gap-2 mt-10 rounded-full bg-green-500 px-7 py-4 font-semibold text-black hover:bg-green-400 transition"
            >
              Explore Programs

              <ArrowRight size={18}/>

            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
}