'use client';

import Image from "next/image";

const PromotionSection = () => {
  return (
    <section className="bg-black py-16 lg:py-24 px-4">
      <div className="container  mx-auto">
        <div className=" rounded-3xl  bg-[#171717] p-8  relative overflow-hidden">
          {/* Background decorative images */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 translate-x-[-20%] translate-y-[20%]"
            aria-hidden="true"
          >
            <Image
              src="/images/bg-left.svg"
              alt=""
              width={160}
              height={160}
              className="w-100 h-100 object-contain opacity-90"
              loading="lazy"
            />
          </div>

          <div
            className="pointer-events-none absolute bottom-0 right-0 translate-x-[20%] translate-y-[30%]"
            aria-hidden="true"
          >
            <Image
              src="/images/bg-right.svg"
              alt=""
              width={160}
              height={160}
              className="w-100 h-100 object-contain opacity-90"
              loading="lazy"
            />
          </div>

          <div className="text-center relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center bg-[#DAC8ED12] text-[#9268AF] px-4 py-2 rounded-full text-sm mb-6">
              <Image
                src="/icons/Group16.png" // 👈 replace with your image
                alt="Decor Right"
                width={100}
                height={100}
                className="w-3 h-3 mr-3 object-contain"
              />
              Limited Time Offer
            </div>

            {/* Title */}
            <h2
              className="text-3xl lg:text-5xl xl:text-6xl mb-6 leading-tight  font-bebas-neue
             bg-gradient-to-t from-[#DAC8ED] to-[#9268AF] bg-clip-text text-transparent"
            >  GET YOUR FREE FLOWER
            </h2>

            {/* Description */}
            <p className="text-[#737373] text-base lg:text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
              Buy any cup of our premium coffee and receive a beautiful fresh flower<br></br>
              absolutely free! Limited time offer - make your coffee experience even more special.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="bg-transparent border border-white/30 text-white px-8 py-3 rounded-full hover:bg-white/10 transition-colors font-medium">
                Order Coffee Now →
              </button>
              <button className="bg-[#9268AF]  text-white px-8 py-3 rounded-full transition-colors font-medium flex items-center">
                <Image
                  src="/icons/whitecup.svg"
                  alt="Flower Icon"
                  width={16}
                  height={16}
                  className="mr-2"
                />
                View Menu →
              </button>
            </div>

            {/* Features */}
            <div className="w-full max-w-2xl mx-auto">
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {/* Item 1 */}
                <div className="flex items-center justify-center sm:justify-start ">
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <Image
                      src="/icons/orangecup.svg"
                      alt="Coffee Icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="text-white/80 text-sm sm:text-base">Premium Coffee</span>
                </div>

                {/* Item 2 */}
                <div className="flex items-center justify-center sm:justify-start   ">
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <Image
                      src="/icons/offer.svg"
                      alt="Offer Icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="text-white/80 text-sm sm:text-base">Fresh Flowers</span>
                </div>

                {/* Item 3 */}
                <div className="flex items-center justify-center sm:justify-start ">
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <Image
                      src="/icons/greenbox.svg"
                      alt="Gift Icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="text-white/80 text-sm sm:text-base">Free Gift</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
export default PromotionSection;
