"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const Footer = () => {
    const footerRef = useRef<HTMLDivElement>(null);
    const newsletterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (footerRef.current) {
            const bg = footerRef.current.querySelector(".footer-bgword") as HTMLElement;
            if (bg) {
                gsap.to(bg, {
                    xPercent: -50,
                    repeat: -1,
                    duration: 20,
                    ease: "linear",
                });
            }
        }

        if (newsletterRef.current) {
            const kids = newsletterRef.current.querySelectorAll(".nl-anim");
            gsap.from(kids, {
                scrollTrigger: {
                    trigger: newsletterRef.current,
                    start: "top 85%",
                },
                y: 40,
                duration: 0.7,
                stagger: 0.1,
                ease: "power2.out",
            });
        }

        return () => ScrollTrigger.getAll().forEach((st) => st.kill());
    }, []);

    return (
        <>
            {/* Newsletter Section */}
            <div id="newsletter" className="bg-[#9268AF] pb-[1vh] sm:pb-[10vh]">
                <div ref={newsletterRef} className="rounded-t-[56px] bg-[#9268AF] pt-[10vh] px-4 md:px-8">
                    <div className="container mx-auto flex flex-col lg:flex-row gap-10 lg:gap-[20%]">
                        {/* Left - Text */}
                        <div className="flex flex-col font-bebas-neue  text-left ">
                            <h3 className="text-[clamp(26px,6vw,66px)] font-normal leading-[1.08] text-[#4a3559]">
                                COFFEE. BOOKS. BLOOMS.
                            </h3>
                            <h3 className="text-[clamp(26px,6vw,66px)] font-normal leading-[1.08] text-[#4a3559]">
                                ALL IN ONE PLACE.
                            </h3>
                        </div>

                        {/* Right - Paragraph + Form */}
                        <div className="flex-1">
                            <p className="mt-3 text-[18px] md:text-[20px] text-[#f2e0d3]  mx-auto lg:mx-0 text-left">
                                At Trio, every visit is a gentle pause — where a good cup, a
                                thoughtful read, and a single bloom can turn your day around.
                            </p>
                            <label className="text-[18px] pt-6 block font-[900] text-[#f2e0d3] text-left">
                                Join the Newsletter
                            </label>
                            <div className="nl-anim mt-6 flex flex-col sm:flex-row gap-4">
                                <input
                                    className="flex-1 rounded-full border-0 bg-[#B78CD3] px-7 py-3 text-[#9268AF] placeholder:text-[#2d1b3f]/70"
                                    placeholder="Enter your Email"
                                />
                                <button className="rounded-full bg-[#A581BF] px-5 py-3 text-[#f2e0d3] w-full sm:w-auto">
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Cup Image Section */}
                    <div className="container mx-auto mt-[20%] sm:mt-[10%] md:mt-[23%] lg:mt-[10%] xl:mt-[10%]">
                        <div className="relative h-[100px] sm:h-[311px] md:h-[240px] flex justify-center w-full rounded-[26px] bg-[#dac2a7] ">
                            <Image
                                src="/images/coffee-cup.png"
                                alt="Coffee Cup"
                                width={800}
                                height={800}
                                className="absolute top-[-57%] xs:top-[-230px] sm:top[-70] sm:top-[-220px] xs:top-[40%] md:top-[-125px] mx-auto w-[59%] sm:w-[800px] md:w-[549px] xs:w-[67%] h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Section */}
            <div id="footer" className="relative bg-[#9268AF] px-4 md:px-8">
                <div ref={footerRef} className="relative overflow-hidden pt-8">
                    {/* Footer Info Grid */}
                    <div className="container mx-auto flex flex-wrap justify-between gap-6 border-t-2 border-[#F2E1D3] pt-8 text-[#f0e6f8] text-sm">
                        <div className="flex items-start gap-4 w-full sm:w-auto">
                            <Image
                                src="/icons/location-icon.svg"
                                alt="Location"
                                width={24}
                                height={24}
                            />
                            <span>
                                FF, Plaza No 263 - FF Block<br />
                                Commercial Phase 4, Street 8,<br />
                                DHA Sector FF Phase 4,<br />
                                Lahore, 53400
                            </span>
                        </div>
                        <div className="flex items-start justify-start gap-4 w-full sm:w-auto">
                            <Image
                                src="/icons/email-icon.svg"
                                alt="Email"
                                width={24}
                                height={24}
                            />
                            <span>Contact@triobymaham.com</span>
                        </div>
                        <div className="flex items-start justify-start gap-4 w-full sm:w-auto">
                            <Image
                                src="/icons/phone-icon.svg"
                                alt="Phone"
                                width={24}
                                height={24}
                            />
                            <span>+92 334 2872876</span>
                        </div>
                        <div className="flex items-start justify-start gap-4 w-full sm:w-auto">
                            <a
                                href="https://www.instagram.com/triobymaham/?igsh=MWRwdGh4d216cmVr#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2  cursor-pointer" // This ensures that the anchor behaves like a flex container and doesn't disturb layout
                            >
                                <Image
                                    src="/icons/insta_logo.png"
                                    alt="Instagram"
                                    width={32}
                                    height={32}
                                />
                                <span className="text-white">triobymaham</span>
                            </a>
                        </div>


                    </div>


                    {/* Animated Background Word */}
                    <div className="footer-bgword whitespace-nowrap text-[min(20vw,360px)] font-black tracking-[0.02em] mt-20 leading-[70px] sm:leading-[220px] bottom-0 text-center">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <React.Fragment key={i}>
                                <span className="stroke-outline pr-10">CAFE</span>
                                <span className="text-[#F2E0D3] pr-10">TRIO</span>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;
