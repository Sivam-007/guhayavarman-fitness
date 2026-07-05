"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  Trophy,
  HeartHandshake,
  ShieldCheck,
  Clock3,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    description:
      "Train with world-class machines designed for performance and safety.",
  },
  {
    icon: Trophy,
    title: "Certified Trainers",
    description:
      "Professional coaches helping you achieve your fitness goals faster.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Plans",
    description:
      "Every member receives a customized workout and nutrition roadmap.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description:
      "Clean, secure, and hygienic facilities maintained every single day.",
  },
  {
    icon: Clock3,
    title: "Flexible Schedule",
    description:
      "Workout whenever it suits you with extended opening hours.",
  },
  {
    icon: Sparkles,
    title: "Luxury Experience",
    description:
      "Experience premium interiors, ambience, and member-first services.",
  },
];

const stats = [
  { value: "5000+", label: "Happy Members" },
  { value: "12+", label: "Years Experience" },
  { value: "25+", label: "Expert Trainers" },
  { value: "98%", label: "Success Rate" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-yellow-500">
            Why Choose Us
          </p>

          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Why Members Trust Us
          </h2>

          <p className="text-gray-400">
            More than a gym — we deliver a premium fitness experience designed
            to transform your lifestyle.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity:0,y:30 }}
                whileInView={{ opacity:1,y:0 }}
                viewport={{ once:true }}
                transition={{ delay:index*.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition hover:border-yellow-500 hover:bg-white/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 text-black">
                  <Icon size={28}/>
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}

        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">

          {stats.map((stat,index)=>(
            <motion.div
              key={index}
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{delay:index*.1}}
              className="text-center"
            >
              <h3 className="text-5xl font-bold text-yellow-500">
                {stat.value}
              </h3>

              <p className="mt-2 text-gray-400">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}