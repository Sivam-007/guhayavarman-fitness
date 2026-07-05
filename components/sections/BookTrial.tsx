"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CalendarCheck } from "lucide-react";

export default function BookTrial() {
    const [form, setForm] = useState({
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  goal: "Fat Loss",
});
const [error, setError] = useState("");
const handleTrialBooking = () => {
    if (!form.name.trim()) {
  setError("Please enter your name.");
  return;
}

if (!form.phone.trim()) {
  setError("Please enter your phone number.");
  return;
}

if (!/^\d{10}$/.test(form.phone)) {
  setError("Please enter a valid 10-digit phone number.");
  return;
}

setError("");
  const message = `🏋️ New Free Trial Booking

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

Goal: ${form.goal}

Preferred Date: ${form.date}
Preferred Time: ${form.time}`;

  window.open(
    `https://wa.me/919876543210?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};
  return (
    <section
      id="trial"
      className="bg-[#050706] py-24 px-6 text-white"
    >
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            Free Trial
          </p>

          <h2 className="text-5xl font-bold">
            Book Your Free Trial
          </h2>

          <p className="mt-6 text-white/60">
            Experience our premium gym before becoming a member.
          </p>

        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >

          <div className="grid gap-5 md:grid-cols-2">

            <input
  type="text"
  placeholder="Full Name"
  value={form.name}
  onChange={(e) =>
    setForm({ ...form, name: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="tel"
  placeholder="Phone Number"
  value={form.phone}
  onChange={(e) =>
    setForm({ ...form, phone: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="email"
  placeholder="Email Address"
  value={form.email}
  onChange={(e) =>
    setForm({ ...form, email: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="date"
  value={form.date}
  onChange={(e) =>
    setForm({ ...form, date: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="time"
  value={form.time}
  onChange={(e) =>
    setForm({ ...form, time: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <select
  value={form.goal}
  onChange={(e) =>
    setForm({ ...form, goal: e.target.value })
  }
  className="rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
>
  <option>Fat Loss</option>
  <option>Muscle Building</option>
  <option>Weight Gain</option>
  <option>Strength Training</option>
  <option>General Fitness</option>
</select>

          </div>
{error && (
  <p className="mt-6 text-center font-medium text-red-400">
    {error}
  </p>
)}
          <button
  type="button"
  onClick={handleTrialBooking}
  className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400"
>
 <CalendarCheck size={20} />

            Book Free Trial

          </button>

        </motion.form>

      </div>
    </section>
  );
}