import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "@/styles/contact.module.css";
import { useFont } from "@/hooks/useFont";

const Icon = ({ name }: { name: string }) => {
  const iconMap: Record<string, React.ReactNode> = {
    email: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    phone: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    home: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    star: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12 2 15.09 10.26 24 10.27 17.18 16.91 20.16 25.12 12 19.54 3.84 25.12 6.82 16.91 0 10.27 8.91 10.26 12 2" />
      </svg>
    ),
  };

  return iconMap[name] || null;
};

const navItems = [
  { label: "Home", icon: "home" },
  { label: "Restaurants", icon: "home" },
  { label: "Reviews", icon: "star" },
  { label: "Contact", icon: "email" },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { greatVibes } = useFont();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 2000);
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

      {/* Contact Section */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              We're Here To Help You
            </p>
            <h1
              className={`mt-4 text-4xl font-light leading-tight text-gray-900 sm:text-5xl ${greatVibes.className}`}
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Get In Touch With <br /> Nisa Sultan
            </h1>
            <p className="mt-6 text-base text-gray-600">
              Have a question or reservation inquiry? We'd love to hear from
              you. Reach out to our team and we'll get back to you as soon as
              possible.
            </p>

            {/* Contact Info */}
            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <Icon name="email" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">E-mail</p>
                  <p className="text-base text-gray-600">info@nisasultan.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <Icon name="phone" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Phone number
                  </p>
                  <p className="text-base text-gray-600">+92 42 3584 2634</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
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
                  Message Sent!
                </h3>
                <p className="mt-2 text-gray-600">
                  Thank you for reaching out. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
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
                    value={formData.name}
                    onChange={handleChange}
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
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20"
                  >
                    <option value="">Select a subject...</option>
                    <option value="reservation">Reservation Inquiry</option>
                    <option value="events">Events & Catering</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message..."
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
                  Send Message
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
