import { Geist, Great_Vibes } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

const navItems = [
  { label: "Menu", icon: "book" },
  { label: "Restaurants", icon: "map" },
  { label: "Services", icon: "briefcase" },
  { label: "Reviews", icon: "star" },

  { label: "Contact", icon: "phone" },
];

function Icon({ name }: { name: string }) {
  if (name === "dots") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <circle cx="6" cy="12" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="18" cy="12" r="2" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "menu") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "map") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M12 2.5c-3.1 0-5.6 2.5-5.6 5.6 0 4.7 4.8 10.2 5.2 10.7.2.2.6.2.8 0 .4-.5 5.2-6 5.2-10.7C17.6 5 15.1 2.5 12 2.5Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="8.1" r="2.1" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "edit") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.06 6.19 16.56 3.69 20.31 7.44 17.81 9.94"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "play") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="m8.5 6.7 7 4.3c.3.2.3.7 0 .9l-7 4.3c-.3.2-.7 0-.7-.4V7.1c0-.4.4-.6.7-.4Z"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (name === "twitter") {
    return (
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showImage, setShowImage] = useState(false);
  const [showBlack, setShowBlack] = useState(false);
  const fadeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    // { label: "Menu" },
    { label: "About Us" },
    { label: "Feedback" },
    { label: "Gallery" },
    { label: "Cooperate Services" },
    { label: "Catering Services" },
    { label: "Career" },
  ];

  useEffect(() => {
    const hasSeenSplash =
      typeof window !== "undefined"
        ? sessionStorage.getItem("home-splash-seen")
        : "true";
    if (hasSeenSplash) {
      setShowSplash(false);
      return;
    }

    setShowSplash(true);
    const timer = setTimeout(() => {
      setShowSplash(false);
      sessionStorage.setItem("home-splash-seen", "true");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      sessionStorage.removeItem("home-splash-seen");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/30 via-transparent to-neutral-950/50" />
        <div className="relative animate-pulse">
          <Image
            src="/ns-logo.png"
            alt="NS Logo"
            width={400}
            height={400}
            priority
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`${geistSans.className} bg-neutral-950 text-white`}>
      {/* Main Section with Video/Image Background */}
      <div className="relative min-h-screen">
        <div className="absolute inset-0 overflow-hidden">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover opacity-80"
            src="/ns-video.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => {
              if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
              const v = videoRef.current;
              if (v) v.pause();
              setShowBlack(true);
              fadeTimerRef.current = setTimeout(() => {
                setShowImage(true);
              }, 800); // wait in black before image fade-in
            }}
          />
          <div
            className={`absolute inset-0 bg-black transition-opacity duration-700 ease-out ${
              showBlack ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-2500 ease-out ${
              showImage ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: "url(/ns-bg.png)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,199,124,0.25),transparent_35%)]" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col items-center px-6 pb-16 pt-12 sm:px-12 lg:px-24">
          {/* Social Media Icons - Fixed at top center */}
          <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-x-4 text-sm text-gray-300">
            <Link
              href="https://facebook.com/nisasultan"
              target="_blank"
              className="hover:text-white transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-3 w-3"
                fill="currentColor"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </Link>
            <Link
              href="https://instagram.com/nisasultan"
              target="_blank"
              className="hover:text-white transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-3 w-3"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </Link>
            {/* <Link
              href="https://linkedin.com/company/nisasultan"
              target="_blank"
              className="hover:text-white transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
            </Link> */}
            {/* <Link
              href="https://twitter.com/nisasultan"
              target="_blank"
              className="hover:text-white transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </Link> */}
          </div>

          {/* Mobile Hamburger Menu - Fixed at top left */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`fixed top-4 left-4 z-50 md:hidden grid h-10 w-10 place-items-center rounded-full bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] text-gray-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_3px_6px_rgba(0,0,0,0.25)] transition-all duration-300 ${
              menuOpen ? "opacity-0 invisible" : "opacity-100 visible"
            }`}
          >
            <Icon name="menu" />
          </button>

          {/* Mobile Order Now button - Fixed at top right */}
          <Link
            href="/menu"
            className={`fixed top-4 right-4 z-50 md:hidden rounded-full bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_3px_6px_rgba(0,0,0,0.25)] transition-all duration-300 ${
              menuOpen ? "opacity-0 invisible" : "opacity-100 visible"
            }`}
          >
            Order Now
          </Link>

          <header className="w-full flex justify-center">
            <Image
              src="/ng-logo2.png"
              alt="Nique Logo"
              width={200}
              height={70}
              priority
            />
          </header>

          <main className="flex flex-1 flex-col items-center justify-center text-center">
            <p
              className={`${greatVibes.className} text-3xl text-amber-200/90 sm:text-4xl`}
            >
              The pure taste of
            </p>
            <h1
              className="mt-4 text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                letterSpacing: "-0.02em",
                fontWeight: 500,
              }}
            >
              Turkish Cuisine
            </h1>
            <p
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                letterSpacing: "-0.02em",
                fontWeight: 500,
              }}
              className="mt-3 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Savor authentic flavors with modern elegance.
              <br />
              Experience Turkish warmth in every dish.
            </p>
          </main>

          <nav className="mt-auto w-full max-w-3xl">
            <div className="mx-auto flex w-full items-center gap-3 rounded-full bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] px-5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_3px_6px_rgba(0,0,0,0.25)] transition-all duration-300">
              {/* Hamburger for desktop/tablet */}
              <button
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                className="hidden h-8 w-8 place-items-center rounded-full bg-transparent text-gray-800 transition hover:bg-gray-300/50 md:grid"
              >
                <Icon name="menu" />
              </button>
              {/* Nav items with icons and text */}
              <div className="hidden items-center gap-6 md:flex">
                {navItems.map((item) =>
                  item.label === "Restaurants" ? (
                    <Link
                      key={item.label}
                      href="/restaurants"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : item.label === "Menu" ? (
                    <Link
                      key={item.label}
                      href="/menu"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : item.label === "Services" ? (
                    <Link
                      key={item.label}
                      href="/services"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : item.label === "Reviews" ? (
                    <Link
                      key={item.label}
                      href="/reviews"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : item.label === "Feedback" ? (
                    <Link
                      key={item.label}
                      href="/feedback"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : item.label === "Contact" ? (
                    <Link
                      key={item.label}
                      href="/contact"
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <button
                      key={item.label}
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-800 transition hover:text-gray-600"
                    >
                      <Icon name={item.icon} />
                      <span>{item.label}</span>
                    </button>
                  ),
                )}
              </div>
              {/* Mobile nav with icons and text */}
              <div className="flex items-center justify-evenly flex-1 md:hidden">
                {navItems.map((item) =>
                  item.label === "Restaurants" ? (
                    <Link
                      key={item.label}
                      href="/restaurants"
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  ) : item.label === "Menu" ? (
                    <Link
                      key={item.label}
                      href="/menu"
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  ) : item.label === "Services" ? (
                    <Link
                      key={item.label}
                      href="/services"
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  ) : item.label === "Reviews" ? (
                    <Link
                      key={item.label}
                      href="/reviews"
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  ) : item.label === "Contact" ? (
                    <Link
                      key={item.label}
                      href="/contact"
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  ) : (
                    <button
                      key={item.label}
                      className="flex flex-col items-center gap-1 text-gray-800 transition hover:opacity-70"
                      title={item.label}
                    >
                      <Icon name={item.icon} />
                      <span className="text-[8px] font-medium uppercase tracking-wide">
                        {item.label}
                      </span>
                    </button>
                  ),
                )}
              </div>
              {/* Order Now button - Hidden on mobile, shown on desktop */}
              <Link
                href="/menu"
                className="ml-auto hidden md:block rounded-full bg-gray-800 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg transition hover:bg-gray-700"
              >
                Order Now
              </Link>
            </div>
          </nav>

          {/* Animated Menu Overlay */}
          {menuOpen && (
            <div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm animate-fadeIn"
              onClick={() => setMenuOpen(false)}
            />
          )}
          <div
            className={`fixed top-0 left-0 w-full h-screen z-40 bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] backdrop-blur-sm flex flex-col items-center justify-center transition-all duration-500 ${
              menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            {/* Close button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-8 left-8 text-gray-800 hover:opacity-70 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  d="M18 6L6 18M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Menu items */}
            <div className="space-y-6 text-center">
              {menuItems.map((item) => (
                <div key={item.label}>
                  {item.label === "Menu" ? (
                    <Link
                      href="/menu"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : item.label === "Feedback" ? (
                    <Link
                      href="/feedback"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : item.label === "Gallery" ? (
                    <Link
                      href="/gallery"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : item.label === "About Us" ? (
                    <Link
                      href="/about"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : item.label === "Cooperate Services" ||
                    item.label === "Catering Services" ? (
                    <Link
                      href="/services"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : item.label === "Career" ? (
                    <Link
                      href="/career"
                      className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button className="text-4xl font-light text-gray-800 tracking-wide hover:text-amber-600 transition">
                      {item.label}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
          .animate-slideDown {
            animation: slideDown 0.3s ease-out;
          }
        `}</style>
        </div>
      </div>

      {/* Footer Section - Separate from main background */}
      <Footer />
    </div>
  );
}
