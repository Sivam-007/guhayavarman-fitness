"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do you offer personal training?",
    answer:
      "Yes. Our certified trainers create personalized workout plans based on your fitness goals.",
  },
  {
    question: "What are your gym timings?",
    answer:
      "We are open Monday to Saturday from 5:00 AM to 10:00 PM and Sunday from 6:00 AM to 8:00 PM.",
  },
  {
    question: "Do you provide diet plans?",
    answer:
      "Yes. Premium and Elite members receive customized nutrition guidance from our experts.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes. Every new member can enjoy one complimentary trial session before joining.",
  },
  {
    question: "Do you have separate trainers for men and women?",
    answer:
      "Yes. We have experienced male and female trainers available based on your preference.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes. Free two-wheeler and four-wheeler parking is available for all members.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#050706] py-24 px-6 text-white">
      <div className="mx-auto max-w-4xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-green-400">
            FAQ
          </p>

          <h2 className="text-5xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-white/60">
            Everything you need to know before joining our gym.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold">
                  {faq.question}
                </span>

                {openIndex === index ? (
                  <Minus className="text-green-400" />
                ) : (
                  <Plus className="text-green-400" />
                )}
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-white/70">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}