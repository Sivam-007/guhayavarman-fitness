"use client";

import { motion } from "framer-motion";

export default function SuccessStories() {
  return (
    <section
      id="success"
      className="bg-[#050706] py-24 px-6 text-white"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            Success Stories
          </p>

          <h2 className="text-5xl font-bold">
            Real Members. Real Results.
          </h2>

          <p className="mt-6 text-white/60">
            Every transformation begins with one decision.
          </p>

        </motion.div>
<div className="mt-16 grid gap-10 lg:grid-cols-2">

  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

    <div className="grid grid-cols-2 gap-4">

      <img
        src="/transformations/before1.jpg"
        alt="Before"
        className="h-64 w-full rounded-2xl object-cover"
      />

      <img
        src="/transformations/after1.jpg"
        alt="After"
        className="h-64 w-full rounded-2xl object-cover"
      />

    </div>

    <h3 className="mt-6 text-2xl font-bold">
      Arun Kumar
    </h3>

    <p className="mt-2 text-green-400">
      Lost 18kg in 5 Months
    </p>

    <p className="mt-4 text-white/70">
      The trainers kept me motivated throughout my journey.
      I feel healthier and more confident than ever.
    </p>

  </div>

  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

    <div className="grid grid-cols-2 gap-4">

      <img
        src="/transformations/before2.jpg"
        alt="Before"
        className="h-64 w-full rounded-2xl object-cover"
      />

      <img
        src="/transformations/after2.jpg"
        alt="After"
        className="h-64 w-full rounded-2xl object-cover"
      />

    </div>

    <h3 className="mt-6 text-2xl font-bold">
      Karthik
    </h3>

    <p className="mt-2 text-green-400">
      Gained 9kg Muscle
    </p>

    <p className="mt-4 text-white/70">
      The personalized workout and nutrition plan completely
      transformed my physique.
    </p>

  </div>

</div>
      </div>
    </section>
  );
}