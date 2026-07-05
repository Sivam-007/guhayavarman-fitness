"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";

const links = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
const [active, setActive] = useState("Home");
  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 40);

    const sections = links.map((link) => ({
      name: link.name,
      element:
        link.href === "#"
          ? document.body
          : document.querySelector(link.href),
    }));

    for (const section of sections) {
      if (!section.element || section.name === "Home") continue;

      const rect = section.element.getBoundingClientRect();

      if (rect.top <= 120 && rect.bottom >= 120) {
        setActive(section.name);
        break;
      }
    }

    if (window.scrollY < 100) {
      setActive("Home");
    }
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link href="#" className="flex items-center gap-3">

          <Image
  src="/logo.png"
  alt="Guhayavarman Fitness"
  width={180}
  height={60}
  priority
  className="h-12 w-auto"
/>

        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-8 lg:flex">

          {links.map((link) => (
  <Link
    key={link.name}
    href={link.href}
    onClick={() => setActive(link.name)}
    className={`transition ${
      active === link.name
        ? "text-green-400"
        : "text-white/70 hover:text-green-400"
    }`}
  >
    {link.name}
  </Link>
))}

          <a
            href="#contact"
            className="rounded-full bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
          >
            Join Now
          </a>

        </nav>

        {/* Mobile Button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
{/* Mobile Menu */}

{isOpen && (
  <div className="absolute left-0 top-20 w-full border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">
    <nav className="flex flex-col p-6">

      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          onClick={() => {
  setActive(link.name);
  setIsOpen(false);
}}
          className="border-b border-white/10 py-4 text-white/80 transition hover:text-green-400"
        >
          {link.name}
        </Link>
      ))}

      <a
        href="#contact"
        onClick={() => setIsOpen(false)}
        className="mt-6 rounded-full bg-green-500 py-3 text-center font-semibold text-black transition hover:bg-green-400"
      >
        Join Now
      </a>

    </nav>
  </div>
)}
      </div>
    </header>
  );
}