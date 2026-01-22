import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import { Great_Vibes } from "next/font/google";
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
}

const branches: Branch[] = [
  {
    id: 1,
    image: "/branch-fsbd.png",
    name: "Faisalabad",
    mapsUrl: "https://maps.google.com/?q=Gujranwala+restaurant",
  },
  {
    id: 2,
    image: "/branch-gujranwala.png",
    name: "Gujranwala",
    mapsUrl: "https://maps.google.com/?q=Gujranwala+restaurant",
  },
  {
    id: 3,
    image: "/branch-dolmen.png",
    name: "Dolmen Mall, Lahore",
    mapsUrl: "https://maps.google.com/?q=Dolmen+Mall+restaurant",
  },

  {
    id: 4,
    image: "/branch-gulberg.png",
    name: "Gulberg, Lahore",
    mapsUrl: "https://maps.google.com/?q=Gulberg+restaurant",
  },
  {
    id: 5,
    image: "/branch-lakecity.png",
    name: "Lake City, Lahore",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
  },
  {
    id: 6,
    image: "/branch-dha.png",
    name: "DHA, Lahore",
    mapsUrl: "https://maps.google.com/?q=DHA+restaurant",
  },
  {
    id: 7,
    image: "/branch-sargodha.png",
    name: "Sargodha",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
  },
  {
    id: 8,
    image: "/branch-upcoming.png",
    name: "Coming Soon",
    mapsUrl: "https://maps.google.com/?q=Lake+City+restaurant",
  },
];

export default function Restaurants() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
    };
  }, [isScrolling]);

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

      {/* Get Direction Button */}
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
        Get Direction
      </button>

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
    </div>
  );
}
