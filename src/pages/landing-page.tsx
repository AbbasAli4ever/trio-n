"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


const Section = ({ id, className = "", children }: React.PropsWithChildren<{ id?: string; className?: string }>) => (
  <section id={id} className={className}>
    {children}
  </section>
);

const TrioLandingTailwind = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const hallRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<HTMLDivElement>(null);
  const pledgeRef = useRef<HTMLDivElement>(null);

  const lineTransitionRef = useRef<HTMLDivElement>(null);
  const statementSectionRef = useRef<HTMLDivElement>(null);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);


  type MoodWord = "COFFEE" | "FLOWERS" | "BOOKS";

  const moodWords: MoodWord[] = ["COFFEE", "FLOWERS", "BOOKS"];

  const moodImages: Record<MoodWord, { left: string; right: string }> = {
    COFFEE: {
      left: "/images/cup1.png",
      right: "/images/cup2.png",
    },
    FLOWERS: {
      left: "/images/flovr1.png",
      right: "/images/flovr2.png",
    },
    BOOKS: {
      left: "/images/book1.png",
      right: "/images/book2.png",
    },
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // HALL — parallax
    if (hallRef.current) {
      const img = hallRef.current.querySelector("img") as HTMLElement;
      gsap.to(img, {
        scrollTrigger: { trigger: hallRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
        yPercent: -10,
        scale: 1.05,
        ease: "none",
      });
    }
    // STATEMENT — pin section; words snap to final color step-by-step on scroll
    // STATEMENT — pin + smooth-but-fast per-word color reveal
    if (statementRef.current) {
      const root = statementRef.current;

      if (!root.dataset.split) {
        const lines = Array.from(root.querySelectorAll(".line"));

        lines.forEach((line) => {
          const words = (line.textContent || "").trim().split(/\s+/);
          line.innerHTML = words
            .map((word) => `<span class="word inline-block opacity-30">${word}&nbsp;</span>`)
            .join("");
        });

        root.dataset.split = "1";
      }

      const words = Array.from(root.querySelectorAll<HTMLElement>(".word"));

      // Set all words to faded by default
      gsap.set(words, { color: "#f3e1d321", opacity: 0.1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=140%", // 👈 shorter = faster progress
          pin: true,
          scrub: 0.6, // 👈 more reactive to scroll
          anticipatePin: 1,
        },
      });

      const stepSec = 0.05;  // 👈 faster transition spacing
      const durSec = 0.15;   // 👈 each word animates quicker
      const finalColor = "rgb(243,225,211)";

      words.forEach((word, i) => {
        tl.to(
          word,
          {
            color: finalColor,
            opacity: 1,
            duration: durSec,
            ease: "power1.out", // faster and smooth
          },
          i * stepSec
        );
      });

      ScrollTrigger.refresh();
    }


    if (lineTransitionRef.current && statementRef.current && moodRef.current) {
      const section = lineTransitionRef.current;
      const line = section.querySelector(".line-inner") as HTMLElement;

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,          // instant scroll syncing without smoothing lag
        },
      })
        .to(section, { backgroundColor: "#f0dfd0", ease: "none" }, 0)
        .to(line, { backgroundColor: "#775299", ease: "none" }, 0)
        .to(statementRef.current, { backgroundColor: "#f0dfd0", ease: "none" }, 0)

    }


    if (archRef.current) {
      const section = archRef.current;
      const archContainer = section.querySelector(".arch-container") as HTMLElement;
      const img = section.querySelector(".arch-img") as HTMLElement;

      // keep your initial shape as-is
      gsap.set(archContainer, {
        width: "38vw",
        height: "100vh",
        borderTopLeftRadius: "50%",
        borderTopRightRadius: "50%",
        borderBottomLeftRadius: "0%",
        borderBottomRightRadius: "0%",
        transformOrigin: "center center",
        marginInline: "auto",
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 15%",     // ⬅️ starts a little below top
          end: "+=220vh",       // ⬅️ longer distance = slower animation
          scrub: 1.2,           // a touch smoother (and feels slower)
          pin: false,
          pinSpacing: true,
          anticipatePin: 1,
          // markers: true,      // (optional) turn on to debug positions
        },
      })
        .to(archContainer, {
          width: "100vw",
          height: "100vh",
          borderRadius: "0%",
          ease: "none",
        }, 0)
        .to(img, { scale: 1.25, ease: "none" }, 0);

      // refresh after image/layout settles
      setTimeout(() => ScrollTrigger.refresh(), 50);
    }
    // MOOD — scrub scale
    if (moodRef.current) {
      const words = moodRef.current.querySelectorAll(".mood-word");
      gsap.fromTo(
        words,
        { scale: 0.9, opacity: 0.2 },
        { scrollTrigger: { trigger: moodRef.current, start: "top 70%", end: "bottom 50%", scrub: 1 }, scale: 1, opacity: 1, stagger: 0.2 }
      );
    }

    // PLEDGE
    if (pledgeRef.current) {
      gsap.from(pledgeRef.current, {
        scrollTrigger: { trigger: pledgeRef.current, start: "top 85%" },
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
      });
    }

    // NEWSLETTER




    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  return (
    <main className="min-h-screen bg-[#775299]">
      {/* 1) HERO */}
      <Section id="hero" className="grid  place-items-center bg-[#dac8ed] ">
        <div ref={heroRef} className="container mx-auto pt-48 pb-32">
          <div className="hero-logo relative mx-auto grid place-items-center h-[56vmin] w-[56vmin] max-h-[520px] max-w-[520px]">
            <Image src="/images/Trio_logo.png" alt="Trio logo" fill priority sizes="(max-width: 600px) 56vmin, 520px" style={{ objectFit: "cover" }} />
          </div>

        </div>
      </Section>

      {/* Add the connecting line div */}
      <div className="bg-[#dac8ed]">
        <div className="w-[35px] h-[2px] bg-[#775299] mx-auto"></div>
      </div>
      <div className="bg-[#dac8ed]">
        <div className="w-[2px] h-[1300px] bg-[#775299] mx-auto"></div>

      </div>


      <Section id="arch" className="bg-[#dac8ed]">
        <div ref={archRef} className="relative">
          <div className="arch-container relative overflow-hidden ">
            <Image
              className="arch-img"
              src="/images/cafe-1.png"
              alt="Cafe arch"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover" }}
              onLoad={() => ScrollTrigger.refresh()}
            />
          </div>
        </div>
      </Section>

      {/* 4) BIG STATEMENT */}
      <Section id="statement" className="bg-[#775299] ">

        <div className="w-[2px] h-[300px] bg-[#dac8ed] mx-auto"></div>

        <div className="w-[35px] h-[2px] bg-[#dac8ed] mx-auto"></div>

        <div ref={statementRef} className="mx-auto py-[15vh] px-32">
          {[
            "TRIO WAS BORN OUT OF A LOVE FOR",
            "SLOW MORNINGS, HEARTFELT",
            "READS, AND MOMENTS MADE",
            "SPECIAL WITH A SINGLE BLOOM.",
          ].map((t, i) => (
            <p
              key={i}
              className="line font-bebas text-[7vw] font-bold leading-none tracking-[0.02em] uppercase"
            >
              {t}
            </p>
          ))}
        </div>
      </Section>

      <Section id="transition-line">
        <div
          ref={lineTransitionRef}
          className="transition-line-section bg-[#775299] transition-colors duration-500"
        >
          <div className="line-inner w-[2px] h-[2500px] bg-[#f0dfd0] mx-auto"></div>
          <div className="w-[70px] h-[2px] bg-[#775299] mx-auto"></div>

        </div>
      </Section>


      {/* 5) MOOD */}
      <Section id="mood" className="bg-[#f0dfd0] py-[16vh]">
        <div
          ref={moodRef}
          className="container mx-auto flex flex-col items-center gap-2 px-6 text-center relative"
        >
          <div className="text-[#9268af] mb-10 font-bold text-[30px] ">
            WHAT ARE YOU IN THE MOOD FOR
          </div>
          {moodWords.map((word) => (
            <div
              key={word}
              className="mood-word relative text-[clamp(52px,12vw,140px)] font-black leading-none text-[#b48fc7] cursor-pointer"
              onMouseEnter={() => setHoveredWord(word)}
              onMouseLeave={() => setHoveredWord(null)}
            >
              {word}

              {hoveredWord === word && (
                <>
                  <div className="absolute top-1/2 left-[-740px] w-[670px] h-[670px] -translate-y-1/2">
                    <Image
                      src={moodImages[word].left}
                      alt={`${word} left`}
                      width={670}
                      height={670}
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  <div className="absolute top-1/2 right-[-640px] w-[670px] h-[670px] -translate-y-1/2">
                    <Image
                      src={moodImages[word].right}
                      alt={`${word} right`}
                      width={670}
                      height={670}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 6) PLEDGE CARD */}
      <section id="pledge" className="bg-[#f0dfd0] pt-[10vh] pb-[22vh] rounded-b-[100px] ">
        <div className="container mx-auto ">
          <div
            ref={pledgeRef}
            className="relative overflow-hidden rounded-[28px] bg-[#fbeee2] p-25 text-center shadow-[0_10px_50px_rgba(0,0,0,0.06)]"
          >
            {/* Top Badge */}
            <div className=" flex mx-auto w-max rounded-full border w- border-[#e2b7fe] text-center bg-[#eee5fa] px-3 py-1 text-[16px] text-[#9268af] font-medium">
              Partnered with SwiftNine – Planting 1 Trillion Trees Together
              <div className="w-[2px]  ml-3 mr-3 bg-[#dac8ed] "></div>

              <div className="w-6 h-6 rounded-full bg-[#dac8ed] ">
              </div >
            </div>

            {/* Heading */}
            <h2 className="mt-15 mb-2 text-[clamp(28px,6.5vw,56px)] font-extrabold  leading-[1.05] text-[#1e1e1e]">
              EVERY COFFEE YOU BUY <br />
              <span className="text-[#8f64bd]">PLANTS A TREE</span>
            </h2>

            {/* Subtext */}
            <p className="mx-auto mb-8 mt-7 max-w-[740px] text-[17px] text-[#737373] text-base">
              Every coffee you buy helps fund global reforestation<br /> efforts. Together, we sip, we gift, we grow.
            </p>

            {/* Buttons with Image Icons */}
            <div className="flex justify-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-full border border-[#9268af] px-5 py-2 text-[16px] font-sans text-[#9268af] bg-[#fbeee2] hover:bg-[#f0dfd0] transition">
                <Image
                  src="/icons/cart-icon.svg"
                  alt="Plant Icon"
                  width={18}
                  height={18}
                />
                Plant with Us
              </button>
              <button className="inline-flex items-center gap-2 rounded-full bg-[#9268af] px-5 py-2 text-[16px] font-sans text-[#fbeee2] hover:bg-[#69458d] transition">
                <Image
                  src="/icons/plant-icon.svg"
                  alt="Cart Icon"
                  width={18}
                  height={18}
                />
                Order Now
              </button>
            </div>

            {/* Background radial dots */}
            <div className="pointer-events-none absolute inset-0  " />

            {/* Palm tree backgrounds */}
            <Image
              src="/images/palm-left.svg"
              alt="Palm Left"
              width={350}
              height={350}
              className="absolute bottom-0 left-[50px] z-0 "
            />
            <Image
              src="/images/palm-right.svg"
              alt="Palm Right"
              width={350}
              height={350}
              className="absolute bottom-0 right-[50px] z-0 "
            />
          </div>
        </div>
      </section>

      {/* 7) NEWSLETTER BAND */}



    </main>
  );
}
export default TrioLandingTailwind
