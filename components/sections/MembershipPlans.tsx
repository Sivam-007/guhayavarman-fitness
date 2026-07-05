"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";

const plans = {
  monthly: [
    {
      name: "Basic",
      price: "₹999",
      featured: false,
      features: [
        "Gym Access",
        "Cardio Zone",
        "Locker Facility",
        "Basic Support",
      ],
    },
    {
      name: "Premium",
      price: "₹1,999",
      featured: true,
      features: [
        "Everything in Basic",
        "Personal Trainer",
        "Diet Plan",
        "Body Assessment",
      ],
    },
    {
      name: "Elite",
      price: "₹2,999",
      featured: false,
      features: [
        "Unlimited Access",
        "VIP Locker",
        "Nutrition Coaching",
        "Priority Support",
      ],
    },
  ],
  yearly: [
    {
      name: "Basic",
      price: "₹9,999",
      featured: false,
      features: [
        "Gym Access",
        "Cardio Zone",
        "Locker Facility",
        "Basic Support",
      ],
    },
    {
      name: "Premium",
      price: "₹19,999",
      featured: true,
      features: [
        "Everything in Basic",
        "Personal Trainer",
        "Diet Plan",
        "Body Assessment",
      ],
    },
    {
      name: "Elite",
      price: "₹29,999",
      featured: false,
      features: [
        "Unlimited Access",
        "VIP Locker",
        "Nutrition Coaching",
        "Priority Support",
      ],
    },
  ],
};

export default function MembershipPlans() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section
  id="programs"
      className="bg-[#050706] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            Membership
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Choose Your Membership
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/60">
            Flexible plans designed for beginners, professionals,
            and serious athletes.
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <div className="flex rounded-full bg-white/5 p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-6 py-2 transition ${
                billing === "monthly"
                  ? "bg-green-500 text-black"
                  : "text-white/70"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBilling("yearly")}
              className={`rounded-full px-6 py-2 transition ${
                billing === "yearly"
                  ? "bg-green-500 text-black"
                  : "text-white/70"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans[billing].map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-3xl border p-8 backdrop-blur-lg ${
                plan.featured
                  ? "border-green-500 bg-green-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-green-500 px-4 py-1 text-sm font-semibold text-black">
                  Most Popular
                </div>
              )}

              <div className="mb-5 flex items-center gap-2">
                <Crown
                  className={
                    plan.featured ? "text-green-400" : "text-white/60"
                  }
                />
                <h3 className="text-2xl font-bold">{plan.name}</h3>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-white/50">/{billing === "monthly" ? "mo" : "yr"}</span>
              </div>

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-10 w-full rounded-full py-3 font-semibold transition ${
                  plan.featured
                    ? "bg-green-500 text-black hover:bg-green-400"
                    : "border border-white/15 hover:border-green-500"
                }`}
              >
                Join Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}