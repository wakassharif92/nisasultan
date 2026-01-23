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
