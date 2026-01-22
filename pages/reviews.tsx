import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";
import styles from "@/styles/reviews.module.css";

interface Review {
  id: number;
  text: string;
  rating: number;
  author: string;
  timeAgo: string;
  avatar: string;
}

const reviews: Review[] = [
  {
    id: 1,
    text: "Absolutely amazing Turkish cuisine! The flavors are authentic and the presentation is exquisite. Service is impeccable and the ambiance is perfect for dining. Every dish was cooked to perfection. Highly recommend Nisa Sultan!",
    rating: 5,
    author: "Ahmed Khan",
    timeAgo: "2 days ago",
    avatar: "/ng-logo2.png",
  },
  {
    id: 2,
    text: "Best Turkish restaurant in town! The kebabs are incredibly tender and flavorful. Staff is very friendly and helpful. The traditional desserts are divine. I've visited multiple times and never disappointed. Worth every visit!",
    rating: 5,
    author: "Fatima Ali",
    timeAgo: "1 week ago",
    avatar: "/ng-logo2.png",
  },
  {
    id: 3,
    text: "Wonderful experience at Nisa Sultan! The meze selection is outstanding and the main courses are prepared with such care. The warm hospitality of the staff made us feel very welcome. Definitely coming back soon!",
    rating: 5,
    author: "Hassan Malik",
    timeAgo: "10 days ago",
    avatar: "/ng-logo2.png",
  },
  {
    id: 4,
    text: "Outstanding food quality and service. The Turkish coffee is perfect and the baklava is the best I've ever tasted. The restaurant atmosphere is elegant and comfortable. Highly recommended for families and groups!",
    rating: 5,
    author: "Zainab Sheikh",
    timeAgo: "2 weeks ago",
    avatar: "/ng-logo2.png",
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(reviews[(currentIndex + i) % reviews.length]);
    }
    return visible;
  };

  return (
    <div className={styles.container}>
      {/* Logo */}
      <div className={styles.logoContainer}>
        <Link href="/">
          <Image
            src="/ns-logo3.png"
            alt="Nisa Sultan Logo"
            width={150}
            height={50}
            priority
          />
        </Link>
      </div>

      <div className={styles.content}>
        {/* Header */}
        <h1 className={styles.title}>
          Taste the authenticity,
          <br />
          <span className={styles.subtitle}>
            experience Turkish excellence.
          </span>
        </h1>

        {/* Google Reviews Section */}
        <div className={styles.trustpilot}>
          <div className={styles.rating}>
            <span className={styles.ratingNumber}>4.8/5</span>
            <div className={styles.trustpilotLogo}>
              <span className={styles.star}>★</span>
              <span className={styles.trustpilotText}>Google</span>
            </div>
          </div>
          <p className={styles.reviewCount}>Based on 892 reviews</p>
          <a
            className={styles.googleButton}
            href="https://www.google.com/maps/place/Nisa+Sultan"
            target="_blank"
            rel="noopener noreferrer"
          >
            Review us on Google
          </a>
        </div>

        {/* Reviews Section */}
        <div className={styles.reviewsSection}>
          <div className={styles.sidebarContainer}>
            <div className={styles.quoteIcon}>"</div>
            <h2 className={styles.sectionTitle}>
              What our
              <br />
              customers are
              <br />
              saying
            </h2>

            {/* Navigation Arrows */}
            <div className={styles.navigation}>
              <button
                onClick={prevReview}
                className={styles.navButton}
                aria-label="Previous review"
              >
                ←
              </button>
              <div className={styles.progressBar}></div>
              <button
                onClick={nextReview}
                className={styles.navButton}
                aria-label="Next review"
              >
                →
              </button>
            </div>
          </div>

          {/* Review Cards */}
          <div className={styles.reviewCards}>
            {getVisibleReviews().map((review, index) => (
              <div key={`${review.id}-${index}`} className={styles.reviewCard}>
                <p className={styles.reviewText}>{review.text}</p>

                <div className={styles.stars}>
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className={styles.starIcon}>
                      ★
                    </span>
                  ))}
                </div>

                <div className={styles.reviewerInfo}>
                  <div className={styles.avatar}>
                    <Image
                      src={review.avatar}
                      alt={review.author}
                      width={50}
                      height={50}
                    />
                  </div>
                  <div className={styles.reviewerDetails}>
                    <p className={styles.authorName}>{review.author}</p>
                    <p className={styles.timeAgo}>{review.timeAgo}</p>
                  </div>
                </div>
              </div>
            ))}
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
