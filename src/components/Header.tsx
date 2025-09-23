'use client';

import { useState } from 'react';
import Image from 'next/image';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-5  sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo with icons */}
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2 mb-1">
                <Image src="/icons/coffeeGlow.svg" alt="Coffee" width={30} height={30} />
                <Image src="/icons/flower.svg" alt="Utensils" width={16} height={16} className="opacity-40" />
                <Image src="/icons/book.svg" alt="Book" width={16} height={16} className="opacity-40" />
              </div>
              <h1 className="">
                <Image src="/icons/triologo.png" alt="Coffee" width={100} height={100} />
              </h1>

            </div>
          </div>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex items-center space-x-6">
              <div className="flex items-center space-x-4 gap-6 bg-[#303030] rounded-full px-6 py-1">
                <Image src="/icons/coffeeGlow.svg" alt="Coffee" width={40} height={40} />
                <Image src="/icons/flower.svg" alt="Utensils" width={20} height={20} className="opacity-40" />
                <Image src="/icons/book.svg" alt="Book" width={20} height={20} className="opacity-40" />
              </div>
            </nav>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <button className="p-3 text-white hover:bg-white/10 bg-[#303030] rounded-full transition-colors">
              <Image src="/icons/cart.svg" alt="Cart" width={20} height={20} />
            </button>
            <button className="hidden md:inline-block bg-[#303030] text-white px-6 py-2 rounded-full text-sm font-medium transition-colors">
              SUBSCRIPTION
            </button>


            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <Image src="/icons/close.png" alt="Close" width={20} height={20} />
              ) : (
                <Image src="/icons/menu.png" alt="Menu" width={20} height={20} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md rounded-lg mt-2 p-4 space-y-4">
            <div className="flex items-center justify-center space-x-4 py-2">
              <Image src="/icons/coffeeGlow.svg" alt="Coffee" width={40} height={40} />
              <Image src="/icons/flower.svg" alt="Utensils" width={20} height={20} className="opacity-40" />
              <Image src="/icons/book.svg" alt="Book" width={20} height={20} className="opacity-40" />
            </div>
            <button className="w-full bg-[#303030] text-white py-2 rounded-full text-sm font-medium transition-colors">
              SUBSCRIPTION
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
