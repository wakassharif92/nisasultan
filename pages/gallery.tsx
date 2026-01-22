import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "@/styles/gallery.module.css";
import { useFont } from "@/hooks/useFont";

const galleryImages = [
  { id: 1, src: "/branch-dha.png", alt: "Turkish cuisine dish 1" },
  { id: 2, src: "/branch-dolmen.png", alt: "Turkish cuisine dish 2" },
  { id: 3, src: "/branch-fsbd.png", alt: "Turkish cuisine dish 3" },
  { id: 4, src: "/branch-gulberg.png", alt: "Turkish cuisine dish 4" },
  { id: 5, src: "/branch-lakecity.png", alt: "Turkish cuisine dish 5" },
  { id: 6, src: "/branch-sargodha.png", alt: "Turkish cuisine dish 6" },
  { id: 7, src: "/branch-gujranwala.png", alt: "Turkish cuisine dish 7" },
  { id: 8, src: "/branch-dha.png", alt: "Turkish cuisine dish 8" },
];

export default function Gallery() {
  const { greatVibes } = useFont();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  // Calculate position for each image in the carousel
  const getImageStyle = (index: number) => {
    const totalImages = galleryImages.length;
    const position = (index - currentIndex + totalImages) % totalImages;

    return {
      position: position,
    };
  };

  return (
    <div className={styles.container}>
      {/* Centered Logo at Top */}
      <div className={styles.logoContainer}>
        <Link href="/">
          <Image
            src="/ns-logo3.png"
            alt="Nisa Sultan Logo"
            width={140}
            height={140}
            priority
            className={styles.logo}
          />
        </Link>
      </div>

      {/* Header Section */}
      <div className={styles.header}>
        <h1
          className={`${styles.title} ${greatVibes.className}`}
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Discover Our
          <br />
          <span className={styles.highlight}>Culinary Gallery</span>
        </h1>
        <p className={styles.subtitle}>
          Explore the rich flavors and authentic Turkish cuisine
          <br />
          at Nisa Sultan. Each dish tells a story of tradition,
          <br />
          passion, and culinary excellence
        </p>
      </div>

      {/* 3D Carousel */}
      <div className={styles.carouselContainer}>
        <div className={styles.carousel}>
          {galleryImages.map((image, index) => {
            const { position } = getImageStyle(index);
            return (
              <div
                key={image.id}
                className={`${styles.carouselItem} ${styles[`position${position}`]}`}
                style={{
                  zIndex: position === 0 ? 10 : 5 - Math.abs(position - 3),
                }}
              >
                <button
                  type="button"
                  className={styles.imageWrapper}
                  onClick={() => openLightbox(index)}
                  aria-label={`Open ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className={styles.image}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className={`${styles.navButton} ${styles.navPrev}`}
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          onClick={nextSlide}
          className={`${styles.navButton} ${styles.navNext}`}
          aria-label="Next image"
        >
          →
        </button>
      </div>

      {/* Curved Arrow Annotation */}
      <div className={styles.annotation}>
        <span className={styles.annotationText}>Click to scroll</span>
        <svg className={styles.curvedArrow} viewBox="0 0 100 80" fill="none">
          <path
            d="M10 10 Q50 40, 90 20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M85 15 L90 20 L85 25"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      {lightboxIndex !== null && (
        <div
          className={styles.lightboxOverlay}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close image"
            >
              ×
            </button>
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                fill
                className={styles.lightboxImage}
              />
            </div>
          </div>
        </div>
      )}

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
