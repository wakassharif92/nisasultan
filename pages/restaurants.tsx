import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import { Great_Vibes } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import styles from "@/styles/restaurants.module.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

interface Branch {
  id: number;
  image: string;
  name: string;
  mapsUrl: string;
  timings: string;
}

const branches: Branch[] = [
  {
    id: 1,
    image: "/branch-fsbd.png",
    name: "Faisalabad",
    mapsUrl: "https://maps.google.com/?q=Gujranwala+restaurant",
    timings: "10:00 AM - 11:00 PM",
  },
  {
    id: 2,
    image: "/branch-gujranwala.png",
    name: "Gujranwala",
    mapsUrl: "https://maps.google.com/?q=Gujranwala+restaurant",
    timings: "10:00 AM - 11:00 PM",
  },
  {
    id: 3,
    image: "/branch-dolmen.png",
    name: "Dolmen Mall, Lahore",
    mapsUrl: "https://maps.google.com/?q=Dolmen+Mall+restaurant",
    timings: "10:00 AM - 12:00 AM",
  },

  {
    id: 4,
    image: "/branch-gulberg.png",
    name: "Gulberg, Lahore",
    mapsUrl: "https://maps.google.com/?q=Gulberg+restaurant",
    timings: "10:00 AM - 11:00 PM",
  },
  {
    id: 5,
    image: "/branch-lakecity.png",
    name: "Lake City, Lahore",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
    timings: "10:00 AM - 12:00 AM",
  },
  {
    id: 6,
    image: "/branch-dha.png",
    name: "DHA, Lahore",
    mapsUrl: "https://maps.google.com/?q=DHA+restaurant",
    timings: "10:00 AM - 11:00 PM",
  },
  {
    id: 7,
    image: "/branch-sargodha.png",
    name: "Sargodha",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
    timings: "10:00 AM - 11:00 PM",
  },
  {
    id: 8,
    image: "/branch-upcoming.png",
    name: "Coming Soon",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
    timings: "Coming Soon",
  },
];

export default function Restaurants() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [showTimingsModal, setShowTimingsModal] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartY = useRef<number>(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;

      e.preventDefault();

      if (e.deltaY > 0) {
        // Scroll down
        scrollToNext();
      } else if (e.deltaY < 0) {
        // Scroll up
        scrollToPrev();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isScrolling) return;

      const touchEndY = e.touches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;

      // Only trigger scroll if swipe is significant enough (> 50px)
      if (Math.abs(deltaY) > 50) {
        e.preventDefault();

        if (deltaY > 0) {
          // Swipe up - scroll down
          scrollToNext();
        } else {
          // Swipe down - scroll up
          scrollToPrev();
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
      container.addEventListener("touchstart", handleTouchStart, {
        passive: true,
      });
      container.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });
    }

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
        container.removeEventListener("touchstart", handleTouchStart);
        container.removeEventListener("touchmove", handleTouchMove);
      }
    };
  }, [isScrolling, currentIndex]);

  const scrollToNext = () => {
    if (isScrolling) return;
    setIsScrolling(true);

    const nextIndex = (currentIndex + 1) % branches.length;
    setCurrentIndex(nextIndex);

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
  };

  const scrollToPrev = () => {
    if (isScrolling) return;
    setIsScrolling(true);

    const prevIndex = (currentIndex - 1 + branches.length) % branches.length;
    setCurrentIndex(prevIndex);

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
  };

  const handleArrowClick = () => {
    scrollToNext();
  };

  const handleGetDirection = () => {
    window.open(branches[currentIndex].mapsUrl, "_blank");
  };

  const handleShowTimings = () => {
    setShowTimingsModal(true);
  };

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Logo */}
      <div className={styles.logoContainer}>
        <Link href="/">
          <Image
            src="/ng-logo2.png"
            alt="Nique Logo"
            width={150}
            height={50}
            priority
          />
        </Link>
      </div>

      {/* Images Container */}
      <div className={styles.imagesWrapper}>
        {branches.map((branch, index) => {
          let positionClass = "";
          if (index < currentIndex) {
            positionClass = styles.slideTop;
          } else if (index > currentIndex) {
            positionClass = styles.slideBottom;
          } else {
            positionClass = styles.active;
          }

          return (
            <div key={branch.id} className={`${styles.slide} ${positionClass}`}>
              <img
                src={branch.image}
                alt={branch.name}
                className={styles.image}
              />
            </div>
          );
        })}
      </div>

      {/* Scroll Down Arrow */}
      {currentIndex < branches.length - 1 && (
        <button
          className={styles.scrollArrow}
          onClick={handleArrowClick}
          aria-label="Scroll to next branch"
        >
          <svg
            className={styles.arrowIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </button>
      )}

      {/* Progress Indicator with Circles */}
      <div className={styles.progressIndicator}>
        {branches.map((branch, index) => (
          <div
            key={branch.id}
            className={styles.progressItemWrapper}
            onClick={() => setCurrentIndex(index)}
            style={{ cursor: "pointer" }}
          >
            <div
              className={`${styles.progressCircle} ${
                index === currentIndex ? styles.activeCircle : ""
              }`}
            >
              {index === currentIndex && <div className={styles.circleFill} />}
            </div>
            <span className={`${styles.progressLabel} ${greatVibes.className}`}>
              {branch.name}
            </span>
            {index < branches.length - 1 && (
              <div className={styles.progressLine} />
            )}
          </div>
        ))}
      </div>

      {/* Get Direction and Timings Buttons */}
      <div className={styles.buttonsContainer}>
        <button className={styles.getDirectionBtn} onClick={handleGetDirection}>
          <svg
            className={styles.directionIcon}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="M12 2.5c-3.1 0-5.6 2.5-5.6 5.6 0 4.7 4.8 10.2 5.2 10.7.2.2.6.2.8 0 .4-.5 5.2-6 5.2-10.7C17.6 5 15.1 2.5 12 2.5Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="8.1" r="2.1" />
          </svg>
          <span className="hidden sm:inline">Get Direction</span>
        </button>
        <button className={styles.getDirectionBtn} onClick={handleShowTimings}>
          <svg
            className={styles.directionIcon}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span className="hidden sm:inline">Our Timings</span>
        </button>
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="absolute left-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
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
        className="absolute right-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
        aria-label="View cart"
      >
        <CartIcon />
      </Link>

      {/* Timings Modal with Framer Motion */}
      <AnimatePresence>
        {showTimingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowTimingsModal(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTimingsModal && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-48 right-8 z-50 w-80 rounded-3xl bg-gradient-to-b from-[#ffffff] to-[#f5f5f5] border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white/80 border-b border-white/30 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <h3 className="text-black font-semibold text-lg truncate">
                  {branches[currentIndex].name}
                </h3>
              </div>
              <button
                onClick={() => setShowTimingsModal(false)}
                className="text-gray-600 hover:text-black transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Menu Items */}
            <div className="max-h-96 overflow-y-auto">
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Saturday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Sunday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Monday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Tuesday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Wednesday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Thursday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0 }}
                className="w-full px-6 py-4 border-b border-white/20 hover:bg-white/50 transition-colors duration-200 text-left group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-gray-600 text-sm font-semibold min-w-fit pt-0.5">
                    Friday
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 group-hover:text-black transition-colors text-sm">
                    {branches[currentIndex].timings}
                  </span>
                </div>
              </motion.button>
            </div>

            {/* Footer Info */}
            <div className="bg-white/80 border-t border-white/30 px-6 py-3 flex justify-between items-center text-xs text-gray-700">
              <span>Scroll to explore</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
