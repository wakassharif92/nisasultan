import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";

const featuredDishes = [
  {
    name: "Must Explain",
    price: "$15.00",
    rating: "3.8",
    image: "/menu/turkish-mezze/1.png",
    description:
      "A bright tomato-forward mezze with herbs and a hint of spice, perfect with warm bread.",
  },
  {
    name: "Must Explain",
    price: "$25.00",
    rating: "4.2",
    image: "/menu/turkish-mezze/1.png",
    description:
      "Char-grilled flavors layered with creamy notes for a hearty starter or side to mains.",
  },
  {
    name: "Must Explain",
    price: "$25.00",
    rating: "4.5",
    image: "/menu/turkish-mezze/1.png",
    description:
      "Smoky peppers, fresh herbs, and olive oil come together in this balanced mezze pick.",
  },
  {
    name: "Must Explain",
    price: "$15.00",
    rating: "4.8",
    image: "/menu/turkish-mezze/1.png",
    description:
      "A zesty, crunchy mix with citrus notes—ideal alongside kebabs or as a stand-alone bite.",
  },
];

const categories = [
  "Turkish Mezze / Appetizers",
  "Doner Rollers & Burgers",
  "Turkish Pide / Pizza",
  "Turkish BBQ & Broast",
  "Desserts",
  "Add-ons",
  "Hot Drinks",
  "Cold Drinks",
];

const categoryDishes: Record<string, typeof featuredDishes> = {
  "Turkish Mezze / Appetizers": featuredDishes,
  "Doner Rollers & Burgers": featuredDishes,
  "Turkish Pide / Pizza": featuredDishes,
  "Turkish BBQ & Broast": featuredDishes,
  Desserts: featuredDishes,
  "Add-ons": featuredDishes,
  "Hot Drinks": featuredDishes,
  "Cold Drinks": featuredDishes,
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const activeIndex = Math.max(categories.indexOf(activeCategory), 0);
  const [selectedDish, setSelectedDish] = useState(featuredDishes[0]);
  const [animationKey, setAnimationKey] = useState(0);

  const handleDishSelection = (dish: (typeof featuredDishes)[0]) => {
    setSelectedDish(dish);
    setAnimationKey((prev) => prev + 1);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const categoryDishList = categoryDishes[cat] || featuredDishes;
    setSelectedDish(categoryDishList[0]);
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gray-100/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-gray-100/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-gray-100/20 blur-2xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Centered Logo at Top */}
        <div className="flex justify-center pt-2 pb-6">
          <Link href="/" className="relative h-50 w-50 sm:h-28 sm:w-28">
            <Image
              src="/ns-logo3.png"
              alt="Nisa Sultan Logo"
              fill
              className="object-contain"
            />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="relative z-20 mb-10 flex flex-nowrap gap-3 overflow-x-auto rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur sm:flex-wrap sm:overflow-visible">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition sm:whitespace-normal ${
                cat === activeCategory
                  ? "bg-white text-gray-900 shadow"
                  : "text-gray-600 hover:bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Item Detail */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="relative z-10 overflow-hidden">
            <div key={animationKey} className="animate-slideInLeft">
              <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900 sm:text-6xl lg:text-7xl">
                {selectedDish.name}
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600">
                {selectedDish.description}
              </p>

              {/* Price */}
              <div className="mt-8 flex items-center gap-3">
                <span className="text-3xl font-bold text-gray-900">
                  {selectedDish.price}
                </span>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="rounded-lg bg-gradient-to-r from-[#c94a5a] to-[#a93d4d] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition hover:shadow-xl">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-[400px] w-[400px] overflow-hidden sm:h-[450px] sm:w-[450px]">
              {/* Main dish image */}
              <div
                key={animationKey + 1000}
                className="animate-slideInRight absolute inset-0 flex items-center justify-center"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={selectedDish.image}
                    alt={selectedDish.name}
                    fill
                    className="rounded-full object-cover p-8"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Slider */}
        <div className="relative z-10 mt-16 overflow-hidden rounded-2xl bg-white/70 shadow-sm backdrop-blur">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {categories.map((cat) => {
              const dishes = categoryDishes[cat] || featuredDishes;
              return (
                <div key={cat} className="w-full flex-shrink-0 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {cat}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {dishes.length} items
                    </span>
                  </div>
                  <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                    {dishes.map((dish, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleDishSelection(dish)}
                        className="group relative flex-shrink-0 cursor-pointer rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          {/* Dish image */}
                          <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-full bg-white">
                            <Image
                              src={dish.image}
                              alt={dish.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          {/* Dish info */}
                          <div className="text-gray-900">
                            <p className="text-sm font-semibold">{dish.name}</p>
                            <p className="mt-1 text-lg font-bold">
                              {dish.price}
                            </p>
                          </div>
                        </div>

                        {/* Select indicator */}
                        <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#c94a5a] to-[#a93d4d] text-white shadow-lg transition group-hover:scale-110">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="absolute left-6 top-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
      >
        <svg
          className="block h-6 w-6"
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
        className="absolute right-6 top-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
        aria-label="View cart"
      >
        <CartIcon />
      </Link>
    </div>
  );
}
