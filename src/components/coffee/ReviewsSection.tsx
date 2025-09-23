'use client';

import { useState } from 'react';

const reviews = [
  {
    id: 1,
    text: "I LOVE SAASCUY. YOUR SERVICES HELPED LOCATE THE PRESS CONTACTS I MAKE A BREAST CANCER AWARENESS VIDEO DID WE GO VIRAL. WE WERE ABLE TO SPREAD THE WORD.",
    author: "Mia Kenric",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
  },
  {
    id: 2,
    text: "TRIO CAFE HAS THE BEST COFFEE IN TOWN. THE ATMOSPHERE IS INCREDIBLE AND THE STAFF IS SO FRIENDLY. I COME HERE EVERY MORNING FOR MY COFFEE FIX.",
    author: "John Smith",
    rating: 5,
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
  },
  {
    id: 3,
    text: "AMAZING QUALITY AND SERVICE. THE COFFEE TASTES EXCEPTIONAL AND THE DESSERTS ARE TO DIE FOR. HIGHLY RECOMMENDED FOR COFFEE LOVERS.",
    author: "Sarah Johnson",
    rating: 5,
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg"
  }
];

const ReviewsSection = () => {
  const [currentReview, setCurrentReview] = useState(0);

  return (
    <section className="bg-black py-16 lg:py-24 px-4">
      <div className="container mx-auto">
        {/* Title */}
        <h2 className="text-[#F2E1D3] font-bebas-neue text-4xl lg:text-7xl mb-16">
          REVIEWS
        </h2>

        {/* Review Card */}
        <div className="bg-gradient-to-r bg-[#171717] rounded-3xl p-8 lg:p-16 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Quote */}
            <blockquote className="text-white font-bebas-neue text-xl lg:text-2xl xl:text-5xl  leading-snug mb-12">
              "{reviews[currentReview].text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center space-x-4 ">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <img
                  src={reviews[currentReview].avatar}
                  alt={reviews[currentReview].author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-lg">
                  {reviews[currentReview].author}
                </p>
                <div className="flex items-center space-x-1" style={{ color: "#9268AF" }}>
                  {[...Array(reviews[currentReview].rating)].map((_, i) => (
                    <span key={i} className="text-lg">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentReview(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentReview === index ? 'bg-purple-500' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
