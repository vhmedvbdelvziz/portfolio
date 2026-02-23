"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo on the left */}
          <div className="flex-shrink-0">
            <Image
              src="/alogo.png"
              alt="Ahmed Abdelaziz Logo"
              width={150}
              height={50}
              className="h-8 w-auto object-contain"
              priority
            />
          </div>

          {/* Navigation links in the center - desktop */}
          <nav className="hidden md:flex items-center gap-10 absolute left-1/2 transform -translate-x-1/2">
            <a
              href="#about"
              className="nav-link text-sm text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 relative"
            >
              About
            </a>
            <a
              href="#portfolio"
              className="nav-link text-sm text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 relative"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              className="nav-link text-sm text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 relative"
            >
              Contact
            </a>
          </nav>

          {/* Connect Me button on the right - desktop */}
          <div className="hidden md:block flex-shrink-0">
            <a
              href="#contact"
              className="px-4 py-1.5 text-sm text-black font-medium rounded-full bg-white border border-black hover:bg-gray-50 transition-colors duration-200"
            >
              Connect Me
            </a>
          </div>

          {/* Hamburger button - mobile */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 text-black"
          >
            {isMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-2">
              <a
                href="#about"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 text-sm text-gray-700 font-medium rounded-lg hover:bg-gray-50"
              >
                About
              </a>
              <a
                href="#portfolio"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 text-sm text-gray-700 font-medium rounded-lg hover:bg-gray-50"
              >
                Portfolio
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 text-sm text-gray-700 font-medium rounded-lg hover:bg-gray-50"
              >
                Contact
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 px-3 py-2 text-sm text-black font-medium rounded-full bg-white border border-black text-center"
              >
                Connect Me
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
