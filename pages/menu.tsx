import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "../components/CartIcon";

type Dish = {
  name: string;
  price: string;
  rating: string;
  image: string;
  description: string;
};

const mezzeDishes: Dish[] = [
  {
    name: "Hummus",
    price: "$8.99",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Creamy chickpea dip blended with tahini, lemon juice, and garlic. A beloved Mediterranean classic.",
  },
  {
    name: "Muhammara",
    price: "$9.99",
    rating: "4.4",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Roasted red peppers and walnuts pureed with pomegranate molasses and spices for a vibrant starter.",
  },
  {
    name: "Baba Ganoush",
    price: "$9.50",
    rating: "4.5",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Smoky roasted eggplant blended with tahini and herbs. An authentic Mediterranean treasure.",
  },
  {
    name: "Tabbouleh",
    price: "$10.99",
    rating: "4.7",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Fresh parsley, tomatoes, and bulgur with lemon-olive dressing. Light and herbaceous.",
  },
];

const donerDishes: Dish[] = [
  {
    name: "Doner Kebab Wrap",
    price: "$12.50",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Slow-roasted beef and lamb with tomato, onion, and tahini garlic sauce in lavash.",
  },
  {
    name: "Adana Burger",
    price: "$13.99",
    rating: "4.5",
    image: "/menu/turkish-mezze/1.png",
    description:
      "Char-grilled minced lamb patty with pickled onions, tomato relish, and labneh spread.",
  },
  {
    name: "Falafel Wrap",
    price: "$11.25",
    rating: "4.4",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Crispy chickpea falafel, shredded lettuce, tomato, and tahini in warm pita bread.",
  },
];

const pideDishes: Dish[] = [
  {
    name: "Lahmacun",
    price: "$14.50",
    rating: "4.7",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Thin-crust Turkish flatbread topped with spiced minced lamb, herbs, and lemon.",
  },
  {
    name: "Sucuk Pide",
    price: "$15.99",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Boat-shaped pide with Turkish beef sausage, kasseri cheese, and peppers.",
  },
  {
    name: "Spinach & Feta Pide",
    price: "$13.75",
    rating: "4.5",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Wood-fired dough filled with spinach, feta, dill, and a drizzle of olive oil.",
  },
];

const bbqDishes: Dish[] = [
  {
    name: "Adana Kebab",
    price: "$18.99",
    rating: "4.8",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Hand-minced spicy lamb skewers, fire-grilled and served with lavash and sumac onions.",
  },
  {
    name: "Chicken Shish",
    price: "$17.50",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Marinated chicken cubes grilled over charcoal with peppers and onions.",
  },
  {
    name: "Mixed Grill",
    price: "$24.99",
    rating: "4.7",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Chef's selection of lamb, chicken, and kofta skewers with grilled vegetables.",
  },
];

const dessertDishes: Dish[] = [
  {
    name: "Baklava",
    price: "$7.50",
    rating: "4.9",
    image: "/menu/turkish-mezze/1.png",
    description:
      "Buttery layers of phyllo with pistachios, baked crisp and soaked in light syrup.",
  },
  {
    name: "Kunefe",
    price: "$8.99",
    rating: "4.8",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Shredded pastry baked with sweet cheese, finished with syrup and crushed pistachios.",
  },
  {
    name: "Rice Pudding",
    price: "$6.25",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description: "Creamy oven-baked sütlaç with vanilla and a caramelized top.",
  },
];

const addonDishes: Dish[] = [
  {
    name: "Garlic Labneh",
    price: "$3.50",
    rating: "4.5",
    image: "/menu/turkish-mezze/sample-1.png",
    description: "Thick strained yogurt with roasted garlic and olive oil.",
  },
  {
    name: "Ezme Salad",
    price: "$4.25",
    rating: "4.4",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Finely chopped tomatoes, peppers, and herbs with pomegranate molasses.",
  },
  {
    name: "Pide Bread Basket",
    price: "$3.99",
    rating: "4.6",
    image: "/menu/turkish-mezze/1.png",
    description:
      "Warm house-baked Turkish bread with sesame and nigella seeds.",
  },
];

const hotDrinkDishes: Dish[] = [
  {
    name: "Turkish Tea",
    price: "$3.00",
    rating: "4.7",
    image: "/menu/turkish-mezze/sample-1.png",
    description: "Strong black tea served traditional style in tulip glasses.",
  },
  {
    name: "Turkish Coffee",
    price: "$3.75",
    rating: "4.8",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Finely ground coffee brewed over heat for a rich, aromatic cup.",
  },
  {
    name: "Sahlep",
    price: "$4.50",
    rating: "4.5",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Warm milk drink with orchid root, cinnamon, and a creamy finish.",
  },
];

const coldDrinkDishes: Dish[] = [
  {
    name: "Ayran",
    price: "$3.25",
    rating: "4.6",
    image: "/menu/turkish-mezze/sample-1.png",
    description: "Cold salted yogurt drink, lightly frothed and refreshing.",
  },
  {
    name: "Pomegranate Fizz",
    price: "$4.50",
    rating: "4.4",
    image: "/menu/turkish-mezze/sample-1.png",
    description: "Sparkling water with pomegranate syrup, mint, and lemon.",
  },
  {
    name: "Mint Lemonade",
    price: "$4.25",
    rating: "4.5",
    image: "/menu/turkish-mezze/sample-1.png",
    description:
      "Fresh lemon juice, muddled mint, and a touch of honey over ice.",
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

const categoryDishes: Record<string, Dish[]> = {
  "Turkish Mezze / Appetizers": mezzeDishes,
  "Doner Rollers & Burgers": donerDishes,
  "Turkish Pide / Pizza": pideDishes,
  "Turkish BBQ & Broast": bbqDishes,
  Desserts: dessertDishes,
  "Add-ons": addonDishes,
  "Hot Drinks": hotDrinkDishes,
  "Cold Drinks": coldDrinkDishes,
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const activeIndex = Math.max(categories.indexOf(activeCategory), 0);
  const [selectedDish, setSelectedDish] = useState<Dish>(
    categoryDishes[categories[0]][0],
  );
  const [animationKey, setAnimationKey] = useState(0);
  const tabsRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  React.useEffect(() => {
    checkScroll();
    const tabsElement = tabsRef.current;
    if (tabsElement) {
      tabsElement.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        tabsElement.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, []);

  const handleDishSelection = (dish: Dish) => {
    setSelectedDish(dish);
    setAnimationKey((prev) => prev + 1);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const categoryDishList = categoryDishes[cat] || mezzeDishes;
    setSelectedDish(categoryDishList[0]);
    setAnimationKey((prev) => prev + 1);
  };

  const scroll = (direction: "left" | "right") => {
    if (tabsRef.current) {
      const scrollAmount = 400;
      tabsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-gray-50"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gray-100/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-gray-100/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-gray-100/20 blur-2xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-4 sm:px-8 lg:px-12">
        {/* Header with Back, Logo, and Cart in same row */}
        <div className="flex items-start justify-between mb-3 gap-0">
          {/* Back to home */}
          <Link
            href="/"
            className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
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

          {/* Centered Logo */}
          <Link href="/" className="relative h-35 w-35 ">
            <Image
              src="/ns-logo3.png"
              alt="Nisa Sultan Logo"
              fill
              className="object-contain"
            />
          </Link>

          {/* Cart */}
          <Link
            href="/menu"
            className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg"
            aria-label="View cart"
          >
            <CartIcon />
          </Link>
        </div>

        {/* Category Tabs Navigation */}
        <div className="relative z-20 mb-10 w-full flex items-center gap-4">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg ${
              canScrollLeft
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            aria-label="Scroll tabs left"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Tabs Container */}
          <div
            ref={tabsRef}
            className="flex-1 flex flex-nowrap gap-8 overflow-hidden border-b border-gray-200"
          >
            {categories.map((cat, idx) => {
              const dishCount = categoryDishes[cat]?.length || 0;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`cursor-pointer whitespace-nowrap py-3 text-sm font-medium transition relative ${
                    cat === activeCategory
                      ? "text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {cat.split(" / ")[0]} ({dishCount})
                  {cat === activeCategory && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-white text-gray-900 shadow-md transition hover:shadow-lg ${
              canScrollRight
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            aria-label="Scroll tabs right"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
        {/* Item Detail */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:grid-rows-1 grid-rows-2">
          {/* Right Content - Hero Image (Mobile: Top, Desktop: Right) */}
          <div className="relative flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative h-[300px] w-[300px] overflow-hidden sm:h-[400px] sm:w-[400px] lg:h-[400px] lg:w-[400px] lg:sm:h-[450px] lg:sm:w-[450px]">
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

          {/* Left Content (Mobile: Bottom, Desktop: Left) */}
          <div className="relative z-10 overflow-hidden order-last lg:order-first">
            <div key={animationKey} className="animate-slideInLeft">
              <h1
                className="mt-6 text-5xl font-bold leading-tight text-gray-900 sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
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
                <button className="rounded-full bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-gray-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-300 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_3px_6px_rgba(0,0,0,0.25)]">
                  Add to Cart
                </button>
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
              const dishes = categoryDishes[cat] || mezzeDishes;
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
                        <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#ffffff] to-[#d9d9d9] text-gray-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.2)] transition group-hover:scale-110 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_3px_6px_rgba(0,0,0,0.25)]">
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
    </div>
  );
}
