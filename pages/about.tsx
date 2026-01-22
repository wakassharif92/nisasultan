import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import { useFont } from "@/hooks/useFont";

export default function About() {
  const { greatVibes } = useFont();
  const [activeTab, setActiveTab] = useState<"concept" | "founder" | "team">(
    "concept",
  );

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

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Know Our Story
            </p>
            <h1
              className={`mt-4 text-4xl font-light leading-tight text-gray-900 sm:text-5xl ${greatVibes.className}`}
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              About <br /> Nisa Sultan
            </h1>
            <p className="mt-6 text-base text-gray-600">
              Discover the story behind Pakistan's only authentic Turkish brand.
              From our founder's vision to our passionate team, learn what
              drives us to deliver exceptional Turkish cuisine and experiences.
            </p>
          </div>

          {/* Right Side - Tabs Content */}
          <div>
            {/* Tab Buttons */}
            <div className="mb-8 flex border-b border-gray-300">
              {[
                { id: "concept", label: "The Concept" },
                { id: "founder", label: "Founder" },
                { id: "team", label: "Team" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 font-semibold transition-colors ${
                    activeTab === tab.id
                      ? "border-b-2 border-black text-gray-900"
                      : "border-b-2 border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === "concept" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    The Concept
                  </h2>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Nisa Sultan brings the authentic taste of Turkish cuisine to
                    Pakistan. Our concept is built on the foundation of genuine
                    Turkish traditions, recipes passed down through generations,
                    and a commitment to exceptional quality.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    We believe in creating more than just meals—we create
                    experiences. Every dish tells a story of Turkish heritage,
                    crafted with passion and served with warmth. From our
                    sourcing of ingredients to the presentation on your plate,
                    every detail reflects our dedication to authenticity.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    As Pakistan's first and only authentic Turkish restaurant
                    brand, we're on a mission to make Turkish culture and
                    cuisine accessible to everyone, one dish at a time.
                  </p>
                </div>
              )}

              {activeTab === "founder" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Founder's Vision
                  </h2>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Our founder envisioned bringing the warmth and authenticity
                    of Turkish hospitality to Pakistan. With years of experience
                    in the culinary industry and a deep love for Turkish
                    traditions, the foundation of Nisa Sultan was laid on
                    passion and purpose.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    The journey began with a simple idea: to create a space
                    where people could experience the true flavors of Turkish
                    cuisine prepared by expert chefs trained in traditional
                    methods. This vision has grown into a rapidly expanding
                    chain that continues to set new standards in Pakistani
                    dining.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Every branch, every menu item, and every team member
                    reflects the founder's commitment to excellence and
                    authenticity.
                  </p>
                </div>
              )}

              {activeTab === "team" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Our Team
                  </h2>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Our team is composed of passionate culinary professionals,
                    experienced hospitality experts, and dedicated individuals
                    who share a common love for Turkish culture and cuisine.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    From expert chefs trained in Turkey to skilled kitchen staff
                    and friendly front-of-house teams, every member of Nisa
                    Sultan is committed to delivering unforgettable experiences.
                    We invest in continuous training and development to ensure
                    our team remains at the forefront of culinary excellence.
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    We believe our team is our greatest asset. Together, we
                    create magic in the kitchen and warmth in every interaction
                    with our valued guests.
                  </p>
                </div>
              )}
            </div>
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
