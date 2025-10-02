"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import GenericButton from "../ui/button";
import { Minus, Plus } from "@deemlol/next-icons";
import { useCartAddItem, useCartStore } from "@/store/useCartStore";

type Book = {
    author: string;
    tags: string;
    sku: string;
    categories: string;
    title: string;
    cover: string;
    price: string;
};

export type Rect = { x: number; y: number; w: number; h: number };

const mockBook: Book = {
    title: "A President, A Prime Minister and A Party: A Political Memoir",
    cover: "https://placehold.co/400x600/AA3333/FFFFFF?text=BOOK+COVER",
    price: "1,995",
    tags: "",
    sku: "",
    categories: "",
    author: ""
};

interface BookDialogProps {
    book: Book | null;
    fromRect: Rect | null;
    onClose: () => void;
}

export default function BookDialog({ book, fromRect, onClose }: BookDialogProps) {
    const panelRef = useRef<HTMLDivElement | null>(null);
    const coverRef = useRef<HTMLDivElement | null>(null);

    const [mounted, setMounted] = useState(false);
    const [ghostReady, setGhostReady] = useState(false);
    const [showGhost, setShowGhost] = useState(true);
    const [coverFinalRect, setCoverFinalRect] = useState<Rect | null>(null);

    // Qty UI
    const [quantity, setQuantity] = useState(1);
    const inc = () => setQuantity((q) => Math.min(q + 1, 99));
    const dec = () => setQuantity((q) => Math.max(q - 1, 1));

    // Parse numeric price safely (book may be null here)
    const numericPrice = useMemo(() => {
        const raw = book?.price ?? mockBook.price;
        const p = parseInt(raw.replace(/[^\d]/g, ""), 10);
        return Number.isNaN(p) ? 0 : p;
    }, [book?.price]);

    const addItemToCart = useCartAddItem();

    const handleClose = () => onClose();
    const open = useCartStore((s) => s.open);

    //   const handleAddToCart = useCallback(() => {
    //     if (!book) return; // null-safe
    //     const id = (book.sku || book.title).replace(/\s+/g, "-").toLowerCase();

    //     addItemToCart({
    //       id,
    //       title: book.title,
    //       price: numericPrice,
    //       qty: quantity,
    //       image: book.cover,
    //       slug: id,
    //     });

    //     // If you have a drawer opener, call it here (e.g., useCartDrawerOpen()).
    //   }, [addItemToCart, book, numericPrice, quantity]);
    const handleAddToCart = useCallback(() => {
        if (!book) return; // null-safe
        const id = book.sku || book.title.replace(/\s+/g, "-").toLowerCase();

        addItemToCart({
            id,
            title: book.title,
            price: numericPrice,
            qty: 2,
            image: book.cover,
            slug: id,
        });

        open(); // <---- This opens the cart drawer
    }, [addItemToCart, book, numericPrice, quantity, open]);


    // Lock body scroll while open
    useEffect(() => {
        if (book) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [book]);

    // Measure final cover position
    useLayoutEffect(() => {
        if (!book || !fromRect) return;

        setMounted(true);

        const measure = () => {
            if (coverRef.current) {
                const b = coverRef.current.getBoundingClientRect();
                setCoverFinalRect({ x: b.left, y: b.top, w: b.width, h: b.height });
                setGhostReady(true);
            }
        };

        const id1 = requestAnimationFrame(() => {
            const id2 = requestAnimationFrame(measure);
            (measure as any)._id2 = id2;
        });

        return () => {
            cancelAnimationFrame(id1);
            if ((measure as any)._id2) cancelAnimationFrame((measure as any)._id2);
        };
    }, [book, fromRect]);

    // Compute centers for ghost
    const initialCenter = useMemo(() => {
        if (!fromRect) return null;
        return { cx: fromRect.x + fromRect.w / 2, cy: fromRect.y + fromRect.h / 2 };
    }, [fromRect]);

    const finalCenter = useMemo(() => {
        if (!coverFinalRect) return null;
        return { cx: coverFinalRect.x + coverFinalRect.w / 2, cy: coverFinalRect.y + coverFinalRect.h / 2 };
    }, [coverFinalRect]);

    // Hard guard: don't render without both
    if (!book || !fromRect) return null;

    const title = book.title ?? "Untitled";
    const priceLabel = book.price ? `Rs. ${book.price}` : `Rs. ${mockBook.price}`;

    return (
        <AnimatePresence mode="wait">
            {book && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute inset-0 backdrop-blur-md bg-black/80"
                        onClick={handleClose}
                        aria-hidden="true"
                    />

                    {/* Close */}
                    <motion.button
                        key="closebtn"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.2, duration: 0.25 }}
                        onClick={handleClose}
                        className="absolute top-4 right-4 md:top-6 md:right-6 z-[70] bg-white/15 text-white rounded-full p-2 hover:bg-white/25 transition-colors backdrop-blur-sm"
                        aria-label="Close dialog"
                    />

                    {/* Panel */}
                    <motion.div
                        key="panel"
                        ref={panelRef}
                        className="relative z-10 mx-4 lg:mx-auto max-w-6xl  w-full bg-gradient-to-b from-[#1c1c1c] to-[#141414] border border-white/10 rounded-md shadow-2xl overflow-visible"
                        style={{ pointerEvents: mounted ? "auto" : "none" }}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        role="dialog"
                        aria-modal="true"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Scrollable content */}
                        <div className="max-h-[90vh] overflow-auto px-8   md:px-12">
                            <div className="flex flex-col md:flex-row gap-10 mb-20">
                                {/* Cover */}
                                <div ref={coverRef} className="relative w-full md:w-[35%] max-w-sm md:max-w-none max-md:mx-auto  ">
                        
                                    <Image
                                        src={book.cover}
                                        alt={title}
                                        width={100} // You must provide width and height unless using layout="fill"
                                        height={100}
                                        className={`w-full h-auto object-cover ${showGhost ? "opacity-0" : "opacity-100"}`}
                                    />

                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col text-white pt-8">
                                    <h2 className="text-3xl lg:text-4xl font-medium leading-tight">{book.title}</h2>

                                    <p className="mt-6 text-2xl font-medium">{priceLabel}</p>

                                    {/* dot list (demo data) */}
                                    <div className="mt-5">
                                        <ul className="list-none space-y-3 text-base text-[#B4B4B4] text-[14px]">
                                            <li className="pl-5 relative">
                                                <span className="absolute left-0 top-0 text-4xl leading-5">•</span>
                                                <span className="font-medium">Author:</span> Javed Jabbar
                                            </li>
                                            <li className="pl-5 relative">
                                                <span className="absolute left-0 top-0 text-4xl leading-5">•</span>
                                                <span className="font-medium">ISBN:</span> 45678934567
                                            </li>
                                            <li className="pl-5 relative">
                                                <span className="absolute left-0 top-0 text-4xl leading-5">•</span>
                                                <span className="font-medium">Publisher:</span> Paramount Books
                                            </li>
                                            <li className="pl-5 relative">
                                                <span className="absolute left-0 top-0 text-4xl leading-5">•</span>
                                                <span className="font-medium">Format:</span> Hardback - 340 pages
                                            </li>
                                            <li className="pl-5 relative">
                                                <span className="absolute left-0 top-0 text-4xl leading-5">•</span>
                                                <span className="font-medium">Language:</span> English
                                            </li>
                                        </ul>
                                    </div>


                                    {/* Qty + Add to cart */}
                                    <div className="mt-8 flex flex-wrap items-center gap-4">
                                        <div className="flex h-10 w-50 items-center justify-between rounded-full border border-[#E1E1E1] bg-[#1D1D1D] px-2">
                                            <button onClick={dec} className="text-white/70 hover:text-white transition-colors p-1" aria-label="Decrease">
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="text-lg font-medium">{quantity}</span>
                                            <button onClick={inc} className="text-white/70 hover:text-white transition-colors p-1" aria-label="Increase">
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>


                                        <GenericButton

                                            text={`Add to Cart`}
                                            onClick={handleAddToCart}
                                            textSize="sm"
                                            textColor="#FFFFFF"
                                            borderColor="#8F6BC5"
                                            width="w-1/2"
                                            height="h-10"
                                            bgColor="#8F6BC5"
                                        />
                                    </div>

                                    {/* Meta + share */}
                                    <div className="mt-10 grid grid-cols-1 gap-y-4 text-[#B4B4B4] text-[14px] sm:[grid-template-columns:140px_1fr] sm:gap-x-4">
                                        <span>SKU:</span>
                                        <span>{book.sku || "97347586597013"}</span>

                                        <span>Categories:</span>
                                        <span>{book.categories || "Autobiographies, Biographies, Memoirs & Letters, Politics & Government"}</span>

                                        <span>Tags:</span>
                                        <span>{book.tags || "Paramount Books, Javed Jabbar"}</span>

                                        <span>Share</span>
                                        <div className="flex items-center gap-3">
                                            <button className="rounded-full transition-colors" aria-label="Facebook">
                                                <Image src="/icons/facebook.svg" alt="Facebook" width={20} height={20} />
                                            </button>
                                            <button className="rounded-full transition-colors" aria-label="Twitter">
                                                <Image src="/icons/twitter.svg" alt="Twitter" width={20} height={20} />
                                            </button>
                                            <button className="rounded-full transition-colors" aria-label="Instagram">
                                                <Image src="/icons/instagram.svg" alt="Instagram" width={20} height={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="h-6" /> */}
                        </div>

                        {/* Floating Go Back */}
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-20 ">
                            <button
                                onClick={handleClose}
                                className="px-7 py-4 text-sm text-[#A6A6A6] bg-[#040403] border-2 border-[#393938] rounded-[22px] backdrop-blur-[30px] shadow-lg transition-colors hover:bg-[#3a3a3a]"
                            >
                                Go Back
                            </button>
                        </div>
                    </motion.div>

                    {/* GHOST COVER */}
                    <AnimatePresence>
                        {ghostReady && initialCenter && finalCenter && (
                            <motion.img
                                key={`ghost-${(book.sku || book.title).replace(/\s+/g, "-").toLowerCase()}`}
                                src={book.cover}
                                alt={title}
                                initial={{
                                    position: "fixed" as const,
                                    left: initialCenter.cx,
                                    top: initialCenter.cy,
                                    x: "-50%",
                                    y: "-50%",
                                    width: fromRect.w,
                                    height: fromRect.h,
                                    borderRadius: 0,
                                    padding: 0,

                                    zIndex: 60,

                                }}
                                animate={{
                                    left: finalCenter.cx,
                                    top: finalCenter.cy,
                                    width: coverFinalRect!.w,
                                    height: coverFinalRect!.h,
                                }}
                                exit={{
                                    left: initialCenter.cx,
                                    top: initialCenter.cy,
                                    width: fromRect.w,
                                    height: fromRect.h,
                                }}
                                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                                onAnimationComplete={(def) => {
                                    if (def === "animate") setShowGhost(false);
                                }}
                                style={{ objectFit: "cover" }}
                            />
                        )}
                    </AnimatePresence>
                </div>
            )}
        </AnimatePresence>
    );
}
