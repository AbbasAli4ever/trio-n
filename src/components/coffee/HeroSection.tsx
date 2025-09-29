'use client';

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    // Move the OUTER floater (data-floater). Hover translate is on the INNER .floater-inner (pure CSS).
    const floaters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-floater]")
    );

    // Faster follow speed
    const qx = floaters.map((el) =>
      gsap.quickTo(el, "x", { duration: 0.10, ease: "power2.out" })
    );
    const qy = floaters.map((el) =>
      gsap.quickTo(el, "y", { duration: 0.10, ease: "power2.out" })
    );

    const onMove = (e: MouseEvent) => {
      if (isTouch) return;
      const rect = section.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2); // -1..1
      const ny = (e.clientY - cy) / (rect.height / 2); // -1..1

      floaters.forEach((el, i) => {
        const strength = parseFloat(el.dataset.strength || "12");
        const invert = el.dataset.invert === "true";
        // Slightly stronger movement (×1.4) + opposite to cursor unless invert=true
        const factor = 1.4;
        const dx = (invert ? 1 : -1) * nx * strength * factor;
        const dy = (invert ? 1 : -1) * ny * strength * 0.8 * factor;
        qx[i](dx);
        qy[i](dy);
      });
    };

    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      style={{
        backgroundImage:
          `linear-gradient(180deg, #000000D6 0%, #000000 100%), url('/images/cafe-1.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Floating Images (positions unchanged) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left - Coffee */}
        <div
          data-floater
          data-strength="14"
          className="
      group absolute pointer-events-auto
      top-[20%] left-[8%]
      sm:top-[26%] sm:left-[12%]
      md:top-[28%] md:left-[10%]
      lg:top-[30%] lg:left-[10%]
      w-[clamp(88px,22vw,260px)] aspect-[1/1]
    "
        >
          <div
            className="
        floater-inner rounded-lg overflow-hidden shadow-2xl opacity-95 will-change-transform
        transition-transform duration-300 ease-out group-hover:-translate-y-5
      "
          >
            <img
              src="images/nathan-dumlao-zUNs99PGDg0-unsplash@2x.png"
              alt="Coffee cup"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>

        {/* Top Right - Food */}
        <div
          data-floater
          data-strength="18"
          data-invert="true"
          className="
      group absolute pointer-events-auto
      top-[20%] right-[8%]
      sm:top-[20%] sm:right-[12%]
      md:top-[26%] md:right-[10%]
      lg:top-[30%] lg:right-[10%]
      w-[clamp(80px,20vw,240px)] aspect-[5/6]
    "
        >
          <div
            className="
        floater-inner rounded-lg overflow-hidden shadow-2xl opacity-95 will-change-transform
        transition-transform duration-300 ease-out group-hover:-translate-y-5
      "
          >
            <img
              src="images/monteverdo-barnsley-BXNctQYqPOc-unsplash@2x.png"
              alt="Sandwich"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>

        {/* Bottom Left - Drink */}
        <div
          data-floater
          data-strength="12"
          className="
      group absolute pointer-events-auto
      bottom-[25%] left-[6%]
      sm:bottom-[9%] sm:left-[10%]
      md:bottom-[25%] md:left-[12%]
      lg:bottom-[10%] lg:left-[15%]
      w-[clamp(72px,16vw,200px)] aspect-[3/4]
    "
        >
          <div
            className="
        floater-inner rounded-lg overflow-hidden shadow-2xl opacity-95 will-change-transform
        transition-transform duration-300 ease-out group-hover:-translate-y-5
      "
          >
            <img
              src="images/victoria-shes-8OpyEpJVgiQ-unsplash@2x.png"
              alt="Orange drink"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>

        {/* Bottom Right - Coffee setup */}
        <div
          data-floater
          data-strength="16"
          data-invert="true"
          className="
      group absolute pointer-events-auto
      bottom-[25%] right-[6%]
      sm:bottom-[30%] sm:right-[10%]
      md:bottom-[25%] md:right-[12%]
      lg:bottom-[10%] lg:right-[15%]
      w-[clamp(84px,18vw,240px)] aspect-[4/3]
    "
        >
          <div
            className="
        floater-inner rounded-lg overflow-hidden shadow-2xl opacity-95 will-change-transform
        transition-transform duration-300 ease-out group-hover:-translate-y-5
      "
          >
            <img
              src="images/brigitte-tohm-yRH0JI2S2KA-unsplash@2x.png"
              alt="Coffee setup"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>
      </div>


      {/* Center content (unchanged) */}
      <div className="text-center z-10 px-4">
        <p className="text-[#F2E1D3] text-sm lg:text-base  font-light">
          Money can't buy love, but it can buy
        </p>
        <p className="text-[#F2E1D3] text-sm lg:text-base mb-8 font-light">
          a fancy Coffee.
        </p>

        <div className="mb-8">
          <h2 className="text-[#F2E1D3]  text-6xl font-bebas-neue font-light lg:text-8xl xl:text-[17rem] tracking-tight  ">
            TRIO
          </h2>
          <div className="flex gap-3 items-center justify-center">
            <hr className="w-8 lg:w-30 h-0.5 bg-[#F2E1D3]" />
            <p className="text-[#F2E1D3]/60 text-lg lg:text-xl tracking-[0.3em] font-light">
              CAFE
            </p>
            <hr className="w-8 lg:w-30 h-0.5 bg-[#F2E1D3]" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="rex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
          <Image
            src="/icons/noun-arrow-down.svg"
            alt="Scroll down"
            width={60}
            height={60}
            className="opacity-70"
          />
        </div>
      </div>

      {/* Decorative element */}
      <div className="fixed bottom-6 right-6 flex items-center justify-center z-50">
        <Image
          src="/icons/Component.png"
          alt="Flower Icon"
          width={200}
          height={200}
        />
      </div>
    </section>
  );
};

export default HeroSection;
