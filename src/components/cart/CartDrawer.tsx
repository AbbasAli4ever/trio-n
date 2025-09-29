// components/CartDrawer.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import {
    useCartIsOpen,
    useCartItems,
    useCartClose,
    useCartRemoveItem,
    useCartSetQty,
} from "@/store/useCartStore";
import Image from "next/image";
import { Trash } from "@deemlol/next-icons";

export default function CartDrawer() {
    const isOpen = useCartIsOpen();
    const items = useCartItems();

    // actions (each is a stable function reference from the store)
    const close = useCartClose();
    const removeItem = useCartRemoveItem();
    const setQty = useCartSetQty();

    // derive subtotal safely without causing SSR snapshot churn
    const subtotal = useMemo(
        () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
        [items]
    );

    const overlayRef = useRef<HTMLDivElement | null>(null);

    // esc to close
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        if (isOpen) window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, close]);

    // lock scroll
    useEffect(() => {
        if (!isOpen) return;
        const orig = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = orig;
        };
    }, [isOpen]);

    return (
        <>
            {/* Overlay */}
            <div
                ref={overlayRef}
                aria-hidden={!isOpen}
                onClick={(e) => e.target === overlayRef.current && close()}
                className={`fixed inset-0 z-[70] bg-black/50 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            />

            {/* Drawer */}
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="Shopping cart"
      className={`
    fixed z-[80] bg-[#111] text-white
    transition-transform duration-300 ease-out
    flex flex-col
    left-0 right-0 top-0 bottom-0
    w-full h-[100dvh] rounded-t-2xl
    md:top-4 md:bottom-4 md:right-4 md:left-auto md:w-[420px]
    md:h-auto md:rounded-2xl md:border md:border-white/10
    ${isOpen
      ? "translate-y-0 md:translate-y-0 md:translate-x-0 shadow-2xl"
      : "translate-y-full md:translate-y-0 md:translate-x-[110%] shadow-none"}
  `}

            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <h2 className="text-lg font-medium">Cart ({items.length})</h2>
                    <div className="p-1  bd-[#171717]  hover:bg-white/10 rounded-full border border-[#B4B4B44F]">
                         <button className=" h-6 w-6" onClick={close} aria-label="Close cart">✕</button>

                    </div>
                   
                </div>

                {/* Banner */}
                <div className="m-4 rounded-md bg-[#3A3441] p-2 text-sm flex items-center gap-2">
                    <div className="bg-[#50465A] rounded-md p-3">
                        <Image
                            src="/icons/Group477@2x.png"   // or .png
                            alt=""                    // decorative
                            width={20}
                            height={20}
                            priority
                        />

                    </div>

                    <span className="text-[#9268AF]">Enjoy a flower on us — absolutely free!</span>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-4 pb-28 md:pb-40">
                    {items.length === 0 ? (
                        <div className="p-6 text-center text-gray-300">Your cart is empty.</div>
                    ) : (
                        <ul className="space-y-3">
                            {items.map((it) => (
                                
                                <li key={it.id} className="flex items-center gap-3 rounded-md p-2 bg-white/5 ">
                                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-black/30">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={it.image || "/placeholder.png"} alt={it.title} className="h-full w-full object-cover" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex justify-between ">
                                                 <p className="truncate text-sm">{it.title}</p>
                                              <button onClick={() => removeItem(it.id)} aria-label="Remove item" className="rounded-full flex mb-auto text-gray-400">
                                       <Trash size={20} color="#4D4D4D" />
                                    </button>
                                        </div>
                                   
                                        {it.slug && (
                                            <p className="text-xs pt-1 w-[80%] text-[#707070] hover:text-gray-200">
                                                Rich, bold espresso with a twist of lemon zest
                                            </p>
                                        )}

                                        <div className="mt-2 flex items-center justify-between gap-3">
                                            <div className="flex items-center rounded-md border border-white/10">
                                                <button className="h-7 w-7 hover:bg-white/10" onClick={() => setQty(it.id, it.qty - 1)} aria-label="Decrease quantity">−</button>
                                                <span className="px-3 text-sm">{it.qty}</span>
                                                <button className="h-7 w-7 hover:bg-white/10" onClick={() => setQty(it.id, it.qty + 1)} aria-label="Increase quantity">+</button>
                                            </div>
                                            <span className="text-sm text-gray-300">${(it.price * it.qty).toFixed(2)}</span>
                                        </div>
                                    </div>

                                  
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Footer */}
                <div className="pointer-events-auto absolute bottom-0 left-0 right-0 border-t rounded-b-full border-white/10 bg-[#111] p-4">
                    <div className="mb-3 flex items-center justify-between text-sm">
                        <span>Total</span>
                        <span className="">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="mb-3 flex items-center justify-between text-sm">
                        <span>Estimated Shipping to</span>
                        <span className=" ">TBD</span>
                    </div>
                    <button
                        className="mb-2 w-full rounded-full bg-[#DAC8ED] px-4 py-3 text-sm text-black hover:opacity-90"
                        onClick={() => alert("Proceed to checkout")}
                    >
                        Check Out
                    </button>
                   
                </div>
            </aside>
        </>
    );
}
