import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-neutral-900/50 backdrop-blur-sm border-t border-neutral-800/50">
      <div className="max-w-7xl mx-auto px-6 py-12 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Image
              src="/ng-logo2.png"
              alt="Nisa Sultan Logo"
              width={180}
              height={63}
              priority
            />
          </div>

          {/* Visit Section */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-200">
              Visit
            </h4>
            <div className="space-y-2 text-sm">
              <Link
                href="/contact"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/restaurants"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Find Nearby Branch
              </Link>
            </div>
          </div>

          {/* Explore Section */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-200">
              Explore
            </h4>
            <div className="space-y-2 text-sm">
              <Link
                href="/menu"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Menu
              </Link>
              <Link
                href="/about"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/services"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Catering & Cooperate Services
              </Link>
              <Link
                href="/menu"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Order Now
              </Link>
            </div>
          </div>

          {/* Social Section */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-200">
              Social
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href="https://instagram.com/nisasultan"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/nisasultan"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-neutral-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Nisa Sultan. All rights reserved.</p>
          <p>
            Midnight dining • Created by{" "}
            <a
              href="https://bitsoclock.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              © Bits O' Clock, LLC
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
