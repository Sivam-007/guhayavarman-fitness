"use client";

import { motion } from "framer-motion";

export default function Gallery() {
  return (
    <section
      id="gallery"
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
            Gallery
          </p>

          <h2 className="text-5xl font-bold">
            Experience Our Premium Gym
          </h2>

          <p className="mt-6 text-white/60">
            Take a look inside our modern training facility.
          </p>

        </motion.div>
<div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

  <img
    src="/gallery/gym1.jpg"
    alt="Gym 1"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

  <img
    src="/gallery/gym2.jpg"
    alt="Gym 2"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

  <img
    src="/gallery/gym3.jpg"
    alt="Gym 3"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

  <img
    src="/gallery/gym4.jpg"
    alt="Gym 4"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

  <img
    src="/gallery/gym5.jpg"
    alt="Gym 5"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

  <img
    src="/gallery/gym6.jpg"
    alt="Gym 6"
    className="h-80 w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
  />

</div>
      </div>
    </section>
  );
}