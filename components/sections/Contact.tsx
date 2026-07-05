"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  const [result, setResult] = useState("");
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
    1st Floor, Sami Nivasam,
    <br />
    Plot No. 13A, 1st Street,
    <br />
    Kuberan Nagar Extension,
    <br />
    Madipakkam,
    <br />
    Chennai, Tamil Nadu 600091
  </p>
</div>

            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <Phone className="text-green-400" />

              <div>
                <h3 className="font-semibold">Phone</h3>

                <a
  href="tel:+919962687086"
  className="mt-2 block text-white/60 hover:text-green-400"
>
  +91 99626 87086
</a>
              </div>

            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">

              <Mail className="text-green-400" />

              <div>
                <h3 className="font-semibold">Email</h3>

                <a
  href="mailto:Admin@gvnfit.online"
  className="mt-2 block text-white/60 hover:text-green-400"
>
  Admin@gvnfit.online
</a>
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

          <form
  action="https://api.web3forms.com/submit"
  method="POST"
  className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8"
>
<input
  type="hidden"
  name="access_key"
  value="06596467-0ae0-4d60-b32e-7879f8d0a4f3"
/>
            <input
  type="text"
  name="name"
  placeholder="Your Name"
  className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="email"
  name="email"
  placeholder="Email Address"
  className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <input
  type="tel"
  name="phone"
  placeholder="Phone Number"
  className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <textarea
  name="message"
  rows={5}
  placeholder="Your Message"
  className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none focus:border-green-400"
/>

            <button
            type="submit"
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
  className="mt-10"
>
  <h3 className="mb-5 text-2xl font-bold">
  Find Us On Map
</h3>
  <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1702450101366!2d80.20271207413086!3d12.960955687353414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d4510c9357%3A0xd84540fdcdd8ee6!2sGuhayavarman%20Fitness!5e0!3m2!1sen!2sin!4v1783240140297!5m2!1sen!2sin"
    width="100%"
    height="350"
    style={{ border: 0 }}
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    allowFullScreen
  />
</div>
</motion.div>
        </div>

      </div>
    </section>
  );
}