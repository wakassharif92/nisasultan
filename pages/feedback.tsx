import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "@/styles/contact.module.css";
import { useFont } from "@/hooks/useFont";

const branches = ["Gulberg", "Gujranwala", "Lake City"];
const ratings = ["Excellent", "Good", "Average", "Poor"];

type FormData = {
  branch: string;
  rating: string;
  name: string;
  dob: string;
  email: string;
  phone: string;
  suggestions: string;
};

export default function Feedback() {
  const { greatVibes } = useFont();
  const [formData, setFormData] = useState<FormData>({
    branch: branches[0],
    rating: "",
    name: "",
    dob: "",
    email: "",
    phone: "",
    suggestions: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Feedback submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        branch: branches[0],
        rating: "",
        name: "",
        dob: "",
        email: "",
        phone: "",
        suggestions: "",
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Centered Logo at Top */}
      <div className="flex justify-center pt-4 pb-2">
        <Link href="/" className="relative h-44 w-46">
          <Image
            src="/ns-logo3.png"
            alt="Nisa Sultan Logo"
            fill
            className="object-contain"
          />
        </Link>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              We value your feedback
            </p>
            <h1
              className={`mt-4 text-4xl font-light leading-tight text-gray-900 sm:text-5xl ${greatVibes.className}`}
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Help us improve your experience
            </h1>
            <p className="mt-6 text-base text-gray-600">
              Tell us about your visit to Nisa Sultan. Your thoughts help us
              refine every detail, from service to flavor.
            </p>
          </div>

          {/* Right Side - Feedback Form */}
          <div className={styles.formCard}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-green-600"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Thanks for your feedback!
                </h3>
                <p className="mt-2 text-gray-600">
                  We appreciate you taking the time to help us improve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="branch"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Which Branch did you visit?{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="branch"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                    className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  >
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Please rate your overall experience at Nisa Sultan{" "}
                    <span className="text-red-500">*</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    {ratings.map((rating) => (
                      <label
                        key={rating}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <input
                          type="radio"
                          name="rating"
                          value={rating}
                          checked={formData.rating === rating}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              rating: e.target.value,
                            }))
                          }
                          required
                          className="h-4 w-4 accent-black border-gray-400 text-black focus:ring-black"
                        />
                        <span>{rating}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dob"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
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
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone
                  </label>
                  <div className="mt-2 flex gap-2">
                    <span className="flex items-center rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-700">
                      🇵🇰
                    </span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="suggestions"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Your suggestions
                  </label>
                  <textarea
                    id="suggestions"
                    name="suggestions"
                    value={formData.suggestions}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Share your thoughts with us"
                    className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Submit
                </button>
              </form>
            )}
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
