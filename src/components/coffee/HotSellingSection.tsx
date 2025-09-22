'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const products = [
  {
    id: 1,
    name: "Martinez Cocktail",
    price: "$34",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg"
  },
  {
    id: 2,
    name: "Butterscotch Cake",
    price: "$20.99",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"
  },
  {
    id: 3,
    name: "Arita Porcelain Coffee Cup",
    price: "$12.50",
    description: "Our Arita Coffee Cup is a beautiful addition to your home coffee setup.",
    image: "https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg"
  },
  {
    id: 4,
    name: "Premium Espresso",
    price: "$8.99",
    description: "Rich and bold espresso with perfect crema.",
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
  }
];

const HotSellingSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    // Update visible product count on resize
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth >= 1024 ? 3 : 1);
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);

    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const getVisibleProducts = () => {
    const result = [];
    for (let i = 0; i < visibleCount; i++) {
      const index = (currentIndex + i) % products.length;
      result.push(products[index]);
    }
    return result;
  };

  return (
    <section className="bg-black py-16 lg:py-24 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[#F2E1D3] font-bebas-neue text-4xl lg:text-7xl ">
            HOT SELLING
          </h2>
          
          {/* Desktop Navigation Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Image
                src="/icons/noun-arrow-left.svg"  // <-- your custom icon
                alt="Previous"
                width={100}
                height={100}
              />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Image
                src="/icons/noun-arrow-right.svg"  // <-- your custom icon
                alt="Next"
                width={100}
                height={100}
              />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {getVisibleProducts().map((product) => (
            <div
              key={product.id}
              className="bg-gray-800/50 rounded-2xl overflow-hidden hover:bg-gray-800/70 transition-colors group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-[#F2E1D3] font-bebas-neue text-2xl mb-1">
                    {product.price}
                  </h3>
                  <h4 className="text-[#F2E1D3] text-lg font-medium mb-2">
                    {product.name}
                  </h4>
                  <p className="text-[#F2E1D3]/60 text-sm">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex justify-center space-x-4 mt-8">
          <button
            onClick={prevSlide}
            className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Image
              src="/icons/noun-arrow-left.svg"
              alt="Previous"
              width={100}
              height={100}
            />
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12  flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Image
              src="/icons/noun-arrow-right.svg"
              alt="Next"
              width={100}
              height={100}
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HotSellingSection;