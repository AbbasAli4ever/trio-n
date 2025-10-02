'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ProductCard from './ProductCard'; // Ensure correct path

const products = [
  {
    id: 1,
    name: "Martinez Cocktail",
    price: "$34",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png"
  },
  {
    id: 2,
    name: "Butterscotch Cake",
    price: "$20.99",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png"
  },
  {
    id: 3,
    name: "Arita Porcelain Coffee Cup",
    price: "$12.50",
    description: "Our Arita Coffee Cup is a beautiful addition to your home coffee setup.",
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png"
  },
  {
    id: 4,
    name: "Premium Espresso",
    price: "$8.99",
    description: "Rich and bold espresso with perfect crema.",
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png"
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
          <h2 className="text-[#F2E1D3] font-bebas-neue text-4xl lg:text-7xl">
            HOT SELLING
          </h2>
          
          {/* Desktop Navigation Controls */}
          <div className="hidden lg:flex items-center space-x-4">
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
              className="w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors"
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

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {getVisibleProducts().map((product) => (
            <ProductCard 
              key={product.id}
              product={{
                id: product.id,
                name: product.name,
                description: product.description,
                originalPrice: parseFloat(product.price.substring(1)), // Assuming price starts with $
                currentPrice: parseFloat(product.price.substring(1)), // Assuming price starts with $
                image: product.image,
                slug: product.name.toLowerCase().replace(" ", "-")  // Creating slug from product name
              }}
              filters={[]}  // Optional: Pass filters if necessary
              variant="menu"  // You can switch to "default" based on the variant you want
            />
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
