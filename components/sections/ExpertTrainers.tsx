"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Instagram, Facebook } from "lucide-react";

const trainers = [
  {
    name: "Arjun Kumar",
    role: "Strength Coach",
    experience: "10+ Years",
    image: "/trainers/trainer1.jpg",
  },
  {
    name: "Rahul Sharma",
    role: "Fat Loss Expert",
    experience: "8+ Years",
    image: "/trainers/trainer2.jpg",
  },
  {
    name: "Priya Menon",
    role: "Nutrition Coach",
    experience: "6+ Years",
    image: "/trainers/trainer3.jpg",
  },
];

export default function ExpertTrainers() {
  return (
    <section
      id="trainers"
      className="bg-[#050706] py-24 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            Our Trainers
          </p>

          <h2 className="text-5xl font-bold text-white">
            Meet Our Expert Coaches
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Certified professionals dedicated to helping you achieve
            your fitness goals.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {trainers.map((trainer, index) => (

            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg hover:border-green-400 transition"
            >

              <div className="absolute right-5 top-5 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-black flex items-center gap-1">
                <Award size={14} />
                {trainer.experience}
              </div>

              <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-green-500">

                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              <h3 className="mt-8 text-center text-2xl font-bold text-white">
                {trainer.name}
              </h3>

              <p className="mt-2 text-center text-green-400">
                {trainer.role}
              </p>

              <div className="mt-8 flex justify-center gap-4">

                <button className="rounded-full border border-white/10 p-3 hover:border-green-400 hover:bg-green-500 hover:text-black transition">
                  <Instagram size={20}/>
                </button>

                <button className="rounded-full border border-white/10 p-3 hover:border-green-400 hover:bg-green-500 hover:text-black transition">
                  <Facebook size={20}/>
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}