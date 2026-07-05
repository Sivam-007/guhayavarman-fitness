"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#050706] py-24 px-6 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold">
            Start Your Fitness Journey Today
          </h2>

          <p className="mt-6 text-white/60">
            We'd love to help you achieve your fitness goals.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <div className="space-y-6">

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <MapPin className="text-green-400" />

              <div>
                <h3 className="font-semibold">Address</h3>

                <p className="mt-2 text-white/60">
                  Ramanathapuram,
                  Tamil Nadu,
                  India
                </p>
              </div>

            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <Phone className="text-green-400" />

              <div>
                <h3 className="font-semibold">Phone</h3>

                <p className="mt-2 text-white/60">
                  +91 98765 43210
                </p>
              </div>

            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <Mail className="text-green-400" />

              <div>
                <h3 className="font-semibold">Email</h3>

                <p className="mt-2 text-white/60">
                  info@guhayavarmanfitness.com
                </p>
              </div>

            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <Clock className="text-green-400" />

              <div>
                <h3 className="font-semibold">Working Hours</h3>

                <p className="mt-2 text-white/60">
                  Mon - Sat : 5:00 AM - 10:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Right */}

          <form className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
            />

            <button
              className="flex w-full items-center justify-center gap-2 rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400"
            >
              <Send size={18} />

              Send Message

            </button>

          </form>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="mt-10 lg:col-span-2"
>
  <div className="overflow-hidden rounded-3xl border border-white/10">
    <iframe
      title="Gym Location"
      src="https://www.google.com/maps?q=Ramanathapuram,Tamil+Nadu&output=embed"
      width="100%"
      height="450"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="border-0"
    />
  </div>
</motion.div>
        </div>

      </div>
    </section>
  );
}