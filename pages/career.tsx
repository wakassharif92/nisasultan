import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "../styles/contact.module.css";
import { useFont } from "@/hooks/useFont";

export default function Career() {
  const { greatVibes } = useFont();
  const [expandedSection, setExpandedSection] = useState<string>("authentic");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);

  const whyJoinUs = [
    {
      id: "authentic",
      title: "Authentic Experience",
      description:
        "The roots of Turkish culinary arts under the guidance of expert chefs from Turkey.",
    },
    {
      id: "cultural",
      title: "Cultural Immersion",
      description:
        "Experience the rich heritage and traditions of Turkish hospitality and cuisine.",
    },
    {
      id: "growth",
      title: "Career Growth",
      description:
        "Advance your career with comprehensive training and development opportunities.",
    },
    {
      id: "dynamic",
      title: "Dynamic Environment",
      description:
        "Work in a fast-paced, exciting atmosphere that challenges and inspires you daily.",
    },
    {
      id: "impactful",
      title: "Impactful",
      description:
        "Make a real difference in delivering unforgettable dining experiences to our guests.",
    },
  ];

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "cv" | "selfie",
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === "cv") {
        setCvFile(file);
      } else {
        setSelfieFile(file);
      }
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    type: "cv" | "selfie",
  ) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (type === "cv") {
        setCvFile(file);
      } else {
        setSelfieFile(file);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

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
              Join Our Team
            </p>
            <h1
              className={`mt-4 text-4xl font-light leading-tight text-gray-900 sm:text-5xl ${greatVibes.className}`}
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Career Opportunity
            </h1>
            <p className="mt-6 text-base text-gray-600">
              Join the only Turkish brand in Pakistan! We're looking for
              passionate culinary professionals eager to explore Turkish
              traditions. This unique opportunity lets you build your career
              with a core team of experts, as part of our rapidly growing chain.
              Immerse yourself in authentic Turkish culture and help us deliver
              unforgettable dining experiences in a dynamic environment.
            </p>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold text-gray-900">
                Why Join Us
              </h2>
              <div className="mt-6 space-y-3">
                {whyJoinUs.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md"
                  >
                    <button
                      className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-gray-50"
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === item.id ? "" : item.id,
                        )
                      }
                    >
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center text-lg font-bold text-gray-800">
                        {expandedSection === item.id ? "−" : "+"}
                      </span>
                      <span className="text-base font-semibold text-gray-900">
                        {item.title}
                      </span>
                    </button>
                    {expandedSection === item.id && (
                      <div className="px-4 pb-4 pl-13 text-sm text-gray-600">
                        {item.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Application Form */}
          <div className={styles.formCard}>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Join us
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition-colors focus:border-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-10"
                required
              />
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition-colors focus:border-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-10"
                required
              />
              <div className="flex gap-2">
                <select className="w-20 rounded-xl border border-gray-300 px-2 py-3 text-sm transition-colors focus:border-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-10">
                  <option value="+92">🇵🇰</option>
                  <option value="+90">🇹🇷</option>
                  <option value="+1">🇺🇸</option>
                  <option value="+44">🇬🇧</option>
                </select>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm transition-colors focus:border-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-10"
                  required
                />
              </div>
              <select
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition-colors focus:border-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-10"
                required
              >
                <option value="">Select your preferred branch</option>
                <option value="gulberg">Gulberg Branch</option>
                <option value="dha">DHA Branch</option>
                <option value="bahria">Bahria Town Branch</option>
              </select>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Upload your CV*
                </label>
                <div
                  className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-black hover:bg-gray-100"
                  onDrop={(e) => handleDrop(e, "cv")}
                  onDragOver={(e) => e.preventDefault()}
                  onClick={() => document.getElementById("cv-upload")?.click()}
                >
                  <div className="mb-2 text-4xl">📄</div>
                  <p className="text-sm text-gray-600">
                    {cvFile
                      ? cvFile.name
                      : "Click or drag a file to this area to upload"}
                  </p>
                  <input
                    id="cv-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, "cv")}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Upload your selfie*
                </label>
                <div
                  className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-black hover:bg-gray-100"
                  onDrop={(e) => handleDrop(e, "selfie")}
                  onDragOver={(e) => e.preventDefault()}
                  onClick={() =>
                    document.getElementById("selfie-upload")?.click()
                  }
                >
                  <div className="mb-2 text-4xl">📷</div>
                  <p className="text-sm text-gray-600">
                    {selfieFile
                      ? selfieFile.name
                      : "Click or drag a file to this area to upload"}
                  </p>
                  <input
                    id="selfie-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, "selfie")}
                  />
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Submit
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
