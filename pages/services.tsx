import React from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "@/styles/contact.module.css";
import { useFont } from "@/hooks/useFont";

const Icon = ({ name }: { name: string }) => {
  const iconMap: Record<string, React.ReactNode> = {
    coop: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="7" r="4" />
        <path d="M6 22v-2a6 6 0 0 1 12 0v2" />
      </svg>
    ),
    catering: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 3h16M4 8h16M6 13h12M10 18h4" />
      </svg>
    ),
    check: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  };
  return iconMap[name] || null;
};

export default function Services() {
  const { greatVibes } = useFont();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Centered Logo at Top */}
      <div className="flex justify-center pt-4 pb-2">
        <Link href="/" className="relative h-36 w-36">
          <Image
            src="/ns-logo3.png"
            alt="Nisa Sultan Logo"
            fill
            className="object-contain"
          />
        </Link>
      </div>

      {/* Services Section (mirrors Contact layout) */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Our Services
            </p>
            <h1
              className={`mt-4 text-4xl font-light leading-tight text-gray-900 sm:text-5xl ${greatVibes.className}`}
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Cooperate & Catering
              <br /> Services
            </h1>
            <p className="mt-6 text-base text-gray-600">
              We provide tailored services for events, businesses, and special
              occasions. From office luncheons to grand banquets, our team
              brings authentic Turkish flavors with modern presentation.
            </p>

            {/* Highlights */}
            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <Icon name="coop" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Cooperate Services
                  </p>
                  <p className="text-base text-gray-600">
                    Custom meal plans, corporate events, and team gatherings
                    with seamless logistics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <Icon name="catering" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Catering Services
                  </p>
                  <p className="text-base text-gray-600">
                    Full-service catering with curated menus, onsite staff, and
                    premium tableware.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <Icon name="check" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Why Nisa Sultan
                  </p>
                  <p className="text-base text-gray-600">
                    Authentic taste, consistent quality, and elegant
                    presentation for memorable experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Inquiry Form (same card style) */}
          <div className={styles.formCard}>
            <form className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-gray-700"
                >
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                >
                  <option value="">Select a service...</option>
                  <option value="cooperate">Cooperate Services</option>
                  <option value="catering">Catering Services</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-sm font-medium text-gray-700"
                >
                  Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  placeholder="Event date, guest count, venue, and any special requests..."
                  rows={5}
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="mr-2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 16 16 12 12 8" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                Request Quote
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
      </Link>

      {/* Cart */}
      <Link
        href="/menu"
        className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
        aria-label="View cart"
      >
        <CartIcon />
      </Link>
    </div>
  );
}
