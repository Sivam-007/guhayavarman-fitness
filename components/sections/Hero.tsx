"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Dumbbell, MessageCircle, Star } from "lucide-react";

const stats = [
  { value: "1000+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "4.9", label: "Rating", rating: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <section className="grain relative isolate flex min-h-[100svh] overflow-hidden bg-[#050706]">
      <div className="absolute inset-0 -z-30">
        <Image
          src="/gym-hero.png"
          alt="Athlete training with battle ropes in a premium gym"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_center] sm:object-[62%_center] lg:object-center"
        />
      </div>

      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(3,5,4,.98)_0%,rgba(3,5,4,.91)_31%,rgba(3,5,4,.46)_64%,rgba(3,5,4,.30)_100%)] max-md:bg-[linear-gradient(180deg,rgba(3,5,4,.90)_0%,rgba(3,5,4,.60)_38%,rgba(3,5,4,.94)_78%,#050706_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_43%,rgba(34,197,94,.13),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-[#050706] to-transparent" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-6 pt-6 sm:px-8 sm:pb-8 lg:px-14 xl:px-20">
        <motion.header
          initial={initial}
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between"
        >
          <a href="#" className="group flex items-center gap-3" aria-label="Guhayavarman Fitness home">
            <span className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/8 backdrop-blur-md transition-colors group-hover:border-green-400/50 sm:size-11">
              <Dumbbell className="size-5 text-green-400" strokeWidth={2.4} />
            </span>
            <span className="display-font text-[13px] font-bold leading-[1.1] tracking-[0.14em] uppercase sm:text-sm">
              Guhayavarman
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.38em] text-green-400 sm:text-[10px]">Fitness</span>
            </span>
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs font-semibold text-white/70 backdrop-blur-md sm:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-green-400" />
            </span>
            Accepting new clients
          </div>
        </motion.header>

        <div className="flex flex-1 items-center py-14 sm:py-16 lg:py-12">
          <motion.div
            initial={initial}
            animate="visible"
            transition={{ staggerChildren: reduceMotion ? 0 : 0.1, delayChildren: 0.1 }}
            className="max-w-[790px]"
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="mb-5 flex items-center gap-3 sm:mb-7">
              <span className="h-px w-8 bg-green-400 sm:w-11" />
              <span className="text-[10px] font-bold tracking-[0.24em] text-green-400 uppercase sm:text-xs">Elite 1:1 Coaching</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="hero-copy-shadow display-font max-w-4xl text-[clamp(2.65rem,8.6vw,5.85rem)] font-bold leading-[0.98] tracking-[-0.055em]"
            >
              Transform Your Body.
              <span className="mt-1 block bg-gradient-to-r from-green-300 via-green-400 to-emerald-600 bg-clip-text text-transparent sm:mt-2">
                Transform Your Life.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-sm font-medium leading-7 text-white/66 sm:mt-8 sm:text-base sm:leading-8 lg:text-[17px]"
            >
              Personalized Fitness Coaching <span className="mx-1 text-green-400/80">•</span> Fat Loss <span className="mx-1 text-green-400/80">•</span> Muscle Building <span className="mx-1 text-green-400/80">•</span> Strength Training
            </motion.p>

            <motion.div variants={fadeUp} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-green-500 px-6 text-sm font-extrabold text-[#031407] shadow-[0_12px_40px_rgba(34,197,94,.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-[0_16px_48px_rgba(34,197,94,.34)] sm:px-7"
              >
                Start Your Fitness Journey
                <ArrowUpRight className="size-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
              </a>
              <a
                href="https://wa.me/?text=Hi%20Guhayavarman%20Fitness%2C%20I%27m%20ready%20to%20start%20my%20fitness%20journey."
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-6 text-sm font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-green-400/50 hover:bg-white/12 sm:px-7"
              >
                <MessageCircle className="size-4.5 text-green-400" />
                Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div variants={fadeUp} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="mt-6 flex items-center gap-2 text-[11px] font-semibold text-white/45 sm:mt-7 sm:text-xs">
              <BadgeCheck className="size-4 text-green-400" />
              Personalized plans. Sustainable results. No shortcuts.
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={initial}
          animate="visible"
          variants={fadeUp}
          transition={{ delay: reduceMotion ? 0 : 0.65, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="self-stretch rounded-[1.35rem] border border-white/12 bg-black/35 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:self-start lg:absolute lg:right-14 lg:bottom-11 xl:right-20"
        >
          <div className="grid grid-cols-3 divide-x divide-white/10 rounded-[1rem] border border-white/[0.05] bg-white/[0.055] px-2 py-4 sm:px-3 sm:py-5">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0 px-2.5 text-center sm:px-5 lg:min-w-32">
                <div className="display-font flex items-center justify-center gap-1 text-lg font-bold tracking-tight text-white sm:text-xl">
                  {stat.value}
                  {stat.rating && <Star className="size-3.5 fill-green-400 text-green-400" />}
                </div>
                <div className="mt-1 truncate text-[8px] font-bold tracking-[0.11em] text-white/45 uppercase sm:text-[9px]">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
