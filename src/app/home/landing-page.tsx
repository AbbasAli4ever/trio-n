"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from 'next/navigation';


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
  const router = useRouter();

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
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

    // HERO intro circle/logo
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current,
        {
          scale: isMobile ? 8 : 15,
          opacity: 0,
          backgroundColor: "#765697",
          x: "50%",
          y: "50%",
          borderRadius: "50%",
          height: isMobile ? "60vmin" : "35vmin",
          width: isMobile ? "60vmin" : "35vmin",
          transformOrigin: "center center",
        },
        {
          scale: 1,
          opacity: 1,
          x: "0%",
          y: "0%",
          duration: 2,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-logo img",
        { opacity: 0 },
        { opacity: 1, duration: 1.5, delay: 1.5, ease: "power1.out" }
      );
    }

    // STATEMENT — word-by-word reveal
    if (statementRef.current) {
      const root = statementRef.current;

      if (!root.dataset.split) {
        const lines = Array.from(root.querySelectorAll(".line"));
        lines.forEach((line) => {
          const words = (line.textContent || "").trim().split(/\s+/);
          (line as HTMLElement).innerHTML = words
            .map((word) => `<span class="word inline-block opacity-30">${word}&nbsp;</span>`)
            .join("");
        });
        root.dataset.split = "1";
      }

      const words = Array.from(root.querySelectorAll<HTMLElement>(".word"));
      gsap.set(words, { color: "#f3e1d321", opacity: 0.1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      const stepSec = 0.05;
      const durSec = 0.15;
      const finalColor = "rgb(243,225,211)";

      words.forEach((word, i) => {
        tl.to(
          word,
          { color: finalColor, opacity: 1, duration: durSec, ease: "power1.out" },
          i * stepSec
        );
      });

      ScrollTrigger.refresh();
    }

    // TRANSITION LINE — bg transitions
    if (lineTransitionRef.current && statementRef.current) {
      const section = lineTransitionRef.current;
      const line = section.querySelector(".line-inner") as HTMLElement | null;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      tl.to(section, { backgroundColor: "#f0dfd0", ease: "none" }, 0)
        .to(line, { backgroundColor: "#9268AF", ease: "none" }, 0)
        .to(statementRef.current, { backgroundColor: "#f0dfd0", ease: "none" }, 0);
    }

    // ARCH — grow to full bleed
    if (archRef.current) {
      const section = archRef.current;
      const archContainer = section.querySelector(".arch-container") as HTMLElement | null;
      const img = section.querySelector(".arch-img") as HTMLElement | null;

      if (archContainer) {
        gsap.set(archContainer, {
          height: "100vh",
          width: isMobile ? "60vw" : "38vw",
          borderTopLeftRadius: "50%",
          borderTopRightRadius: "50%",
          borderBottomLeftRadius: "0%",
          borderBottomRightRadius: "0%",
          transformOrigin: "center center",
          marginInline: "auto",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 20%",
            end: "+=220vh",
            scrub: 1.2,
            pin: false,
          },
        });

        tl.to(archContainer, { width: "100vw", height: "100vh", borderRadius: "0%", ease: "none" }, 0);
        if (img) tl.to(img, { scale: 1.25, ease: "none" }, 0);

        setTimeout(() => ScrollTrigger.refresh(), 50);
      }
    }

    // MOBILE: Scroll-triggered mood section animation
    if (isMobile && moodRef.current) {
      const container = moodRef.current;
      const words = gsap.utils.toArray<HTMLElement>(container.querySelectorAll(".mood-word"));
      const allImgs = gsap.utils.toArray<HTMLElement>(container.querySelectorAll(".mood-img"));

      gsap.set(words, { opacity: 0.35, scale: 1, color: "#b48fc7" });
      gsap.set(allImgs, { opacity: 0, y: 10, pointerEvents: "none" });

      const steps = words.length;
      const tl = gsap.timeline({
        defaults: { duration: 0.35, ease: "power1.out" },
        scrollTrigger: {
          trigger: container,
          start: "center center",
          end: `+=${steps * 90}%`,
          pin: true,
          scrub: 0.6,
          snap: {
            snapTo: (value) => {
              const idx = Math.round(value * (steps - 1));
              return idx / (steps - 1 || 1);
            },
            duration: { min: 0.1, max: 0.25 },
            ease: "power1.inOut",
          },
          anticipatePin: 1,
        },
      });

      words.forEach((el, i) => {
        const imgs = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".mood-img"));

        tl.to(words, {
          opacity: (idx) => (idx === i ? 1 : 0.35),
          color: (idx) => (idx === i ? "#8f64bd" : "#b48fc7"),
          scale: (idx) => (idx === i ? 1.02 : 1),
          onUpdate: () => {
            words.forEach((w, wi) => {
              (w.style as any).fontWeight = wi === i ? "900" : "400";
            });
          },
        }, i);

        tl.to(imgs, { opacity: 1, y: 0 }, i).to(imgs, { opacity: 0, y: -8, duration: 0.25 }, i + 0.6);
      });
    }

    // DESKTOP/LAPTOP: Hover effect animation (for larger screens)
    if (!isMobile && moodRef.current) {
      const words = gsap.utils.toArray<HTMLElement>(moodRef.current.querySelectorAll(".mood-word"));

      words.forEach((word) => {
        // Initially hide the images by setting opacity to 0
        gsap.set(word.querySelectorAll(".mood-img"), { opacity: 0 });

        word.addEventListener("mouseenter", () => {
          gsap.to(word, { fontWeight: "900", scale: 1.1, duration: 0.1 });  // Instant font-weight change
          const imgs = word.querySelectorAll(".mood-img");
          gsap.to(imgs, { opacity: 1, y: 0, duration: 0.1 });  // Show images instantly with no animation delay
        });

        word.addEventListener("mouseleave", () => {
          gsap.to(word, { fontWeight: "400", scale: 1, duration: 0.1 });  // Instant font-weight change
          const imgs = word.querySelectorAll(".mood-img");
          gsap.to(imgs, { opacity: 0, y: 10, duration: 0.1 });  // Hide images instantly without animation delay
        });
      });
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

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <main className=" bg-[#9268AF]">
      {/* 1) HERO */}
      <Section id="hero" className="grid place-items-center bg-[#dac8ed] min-h-screen">
        <div ref={heroRef} className="container mx-auto flex justify-center items-center w-full">
          <div className="hero-logo relative mx-auto grid place-items-center w-[30vmin] sm:w-[60vmin] md:w-[40vmin] lg:w-[35vmin] h-[30vmin] sm:h-[60vmin] md:h-[40vmin] lg:h-[35vmin] rounded-full overflow-hidden">
            <Image
              src="/images/Trio_logo.png"
              alt="Trio logo"
              // width={100}
              // height={100}
              fill
              priority
              style={{ objectFit: "cover", opacity: 0 }}
             
            />
          </div>
        </div>
      </Section>

      <div className="bg-[#dac8ed] mt-[-60%] sm:mt-[-13%]">
        <div className="w-[35px] h-[2px] bg-[#9268AF] mx-auto"></div>
      </div>
      <div className="bg-[#dac8ed]">
        <div className="w-[2px] h-[1300px] bg-[#9268AF] mx-auto"></div>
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
      <Section id="statement" className="bg-[#9268AF] ">
        <div className="w-[2px] h-[300px] bg-[#dac8ed] mx-auto"></div>
        <div className="w-[35px] h-[2px] bg-[#dac8ed] mx-auto"></div>

        <div ref={statementRef} className="mx-auto py-[10vh] sm:py-[15vh] px-11 sm:px-32 ">
          {[
            "TRIO WAS BORN OUT OF A LOVE FOR",
            "SLOW MORNINGS, HEARTFELT READS,",
            "AND MOMENTS MADE SPECIAL WITH",
            "A SINGLE BLOOM.",
          ].map((t, i) => (
            <p
              key={i}
              className="line font-bebas-neue text-[10vw] sm:text-[7vw] font-bold leading-13 md:leading-18 sm:leading-40 lg:leading-25 xl:leading-50   tracking-[0.02em] uppercase"
            >
              {t}
            </p>
          ))}
        </div>
      </Section>

      <Section id="transition-line">
        <div ref={lineTransitionRef} className="transition-line-section bg-[#9268AF] transition-colors duration-500">
          <div className="line-inner w-[2px] h-[2500px] bg-[#f0dfd0] mx-auto"></div>
          <div className="w-[70px] h-[2px] bg-[#9268AF] mx-auto"></div>
        </div>
      </Section>

      {/* 5) MOOD */}
      <Section id="mood" className="bg-[#f0dfd0] py-[16vh]">
        <div ref={moodRef} className="container mx-auto flex flex-col items-center gap-2 px-6 text-center relative">
          <div className="text-[#9268af] mb-9 sm:mb-10 font-extrabold text-[22px] sm:text-[30px] lg:text-[35px]">
            WHAT ARE YOU IN THE MOOD FOR
          </div>

          {moodWords.map((word) => (
            <div
              key={word}
              className="mood-word relative text-[clamp(32px,9vw,140px)] font-[400] leading-[80px] sm:leading-[130px] md:leading-[150px] lg:leading-[160px] xl:leading-[170px] text-[#b48fc7] cursor-pointer transition-all duration-300 ease-in-out"
              onMouseEnter={() => setHoveredWord(word)}
               onClick={() => router.push(`/${word.toLowerCase()}`)}// 👈 Add this

              onMouseLeave={() => setHoveredWord(null)}
              style={{ fontWeight: hoveredWord === word ? "900" : "400" }}
            >
              {word}

              {/* LEFT IMG */}
              <div className="mood-img absolute top-[16%] left-[-65%] sm:left-[-50%] md:left-[-223px] lg:left-[-300px] xl:left-[-400px] w-[60%] sm:w-[60%] md:w-[240px] lg:w-[340px] xl:w-[340px] h-[60%] sm:h-[60%] md:h-[240px] lg:h-[340px] xl:h-[340px] -translate-y-1/2 pointer-events-none">
                <Image src={moodImages[word as MoodWord].left} alt={`${word} left`} width={670} height={670} style={{ objectFit: "cover" }} />
              </div>

              {/* RIGHT IMG */}
              <div className="mood-img absolute top-[16%] right-[-65%] sm:right-[-50%] md:right-[-223px] lg:right-[-300px] xl:right-[-390px] w-[60%] sm:w-[60%] md:w-[240px] lg:w-[340px] xl:w-[340px] h-[60%] sm:h-[60%] md:h-[240px] lg:h-[340px] xl:h-[340px] -translate-y-1/2 pointer-events-none">
                <Image src={moodImages[word as MoodWord].right} alt={`${word} right`} width={670} height={670} style={{ objectFit: "cover" }} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 6) PLEDGE */}
      <section id="pledge" className="bg-[#f0dfd0] pt-[10vh] px-5 pb-[5vh] sm:pb-[15vh] rounded-b-[50px] sm:rounded-b-[100px] relative">
        <div className="container mx-auto">
          <div
            ref={pledgeRef}
            className="relative overflow-hidden rounded-[28px] bg-[#fbeee2] px-4 py-6 sm:px-6 sm:py-10 md:px-8 md:py-12 text-center shadow-[0_10px_50px_rgba(0,0,0,0.06)]"
          >
            <div className="flex  mt-1 sm:mt-10 mx-auto w-max rounded-full border border-[#e2b7fe] text-center bg-[#eee5fa] px-3 py-1 sm:px-4 sm:py-2 text-[9px] sm:text-[16px] text-[#9268af] font-medium">
              Partnered with SwiftNine – Planting 1 Trillion Trees Together
              <div className="w-[1px] sm:w-[2px] ml-2 sm:ml-3 mr-2 sm:mr-3 bg-[#dac8ed]"></div>
              <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#dac8ed]"></div>
            </div>

            <h2 className="mt-13 font-bebas-neue mb-2 text-[clamp(28px,6.5vw,56px)] font-normal leading-[1.05] text-[#1e1e1e]">
              EVERY COFFEE YOU BUY <br />
              <span className="text-[#8f64bd]">PLANTS A TREE</span>
            </h2>

            <p className="mx-auto mb-8 mt-7 max-w-[740px] text-[17px] text-[#737373] text-base">
              Every coffee you buy helps fund global reforestation<br /> efforts. Together, we sip, we gift, we grow.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button className="inline-flex justify-center items-center gap-2 rounded-full border border-[#9268af] px-5 py-2 text-[16px] font-sans text-[#9268af] bg-[#fbeee2] hover:bg-[#f0dfd0] transition w-full sm:w-auto">
                <Image src="/icons/cart-icon.svg" alt="Plant Icon" width={18} height={18} />
                Plant with Us
              </button>
              <button className="inline-flex items-center justify-center text-center gap-2 rounded-full bg-[#9268af] px-5 py-2 text-[16px] font-sans text-[#fbeee2] hover:bg-[#69458d] transition w-full sm:w-auto">
                <Image src="/icons/plant-icon.svg" alt="Cart Icon" width={18} height={18} />
                Order Now
              </button>
            </div>

            <div className="pointer-events-none absolute inset-0 " />

            <Image src="/images/palm-left.svg" alt="Palm Left" width={350} height={350} className="absolute bottom-0 left-[50px] sm:left-[100px] z-[-1] " />
            <Image src="/images/palm-right.svg" alt="Palm Right" width={350} height={350} className="absolute bottom-0 right-[50px] sm:right-[100px] z-[-1]" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default TrioLandingTailwind;
