"use client";

import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050706] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4">

        {/* Logo */}

        <div>

          <div className="mb-5">
  <Image
    src="/logo.png"
    alt="Guhayavarman Fitness"
    width={220}
    height={70}
    className="h-16 w-auto"
  />
</div>

          <p className="text-white/60 leading-7">
            Helping people transform their lives through expert coaching,
            modern equipment, and personalized fitness programs.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="mb-6 text-xl font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-3 text-white/60">

            <li><a href="#about">About</a></li>

            <li><a href="#programs">Programs</a></li>

            <li><a href="#trainers">Trainers</a></li>

            <li><a href="#contact">Contact</a></li>

          </ul>

        </div>

        {/* Services */}

        <div>

          <h3 className="mb-6 text-xl font-semibold">
            Services
          </h3>

          <ul className="space-y-3 text-white/60">

            <li>Personal Training</li>

            <li>Weight Loss</li>

            <li>Muscle Building</li>

            <li>Nutrition Coaching</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="mb-6 text-xl font-semibold">
            Contact
          </h3>

          <div className="space-y-4 text-white/60">

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-green-400" />
              +91 99626 87086
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-green-400" />
              info@guhayavarmanfitness.com
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-green-400" />
              Madipakkam, Chennai
            </div>

          </div>

          <div className="mt-6 flex gap-4">

            <a
              href="#"
              className="rounded-full border border-white/10 p-3 transition hover:border-green-400 hover:bg-green-500 hover:text-black"
            >
              <Instagram size={18} />
            </a>

            <a
              href="#"
              className="rounded-full border border-white/10 p-3 transition hover:border-green-400 hover:bg-green-500 hover:text-black"
            >
              <Facebook size={18} />
            </a>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-white/10 py-6 text-center text-white/50">

        © {year} Guhayavarman Fitness. All Rights Reserved.

      </div>

    </footer>
  );
}