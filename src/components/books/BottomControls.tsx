"use client";

import type { Genre } from "@/types/books";
import { genres } from "@/types/books";

const GENRE_ICONS: Record<string, string> = {
  Mystery: "/icons/mystery.svg",
  Romance: "/icons/romance.svg",
  Horror:  "/icons/horror.svg",
  Crime:   "/icons/crime.svg",
  Comedy:  "/icons/comedy.svg",
};

const ICONS = {
  sparkle: "/icons/sparkle.svg",
  mic:     "/icons/mic.png",
  send:    "/icons/arrow-up.svg",
};

export default function BottomControls({
  active,
  setActive,
  query,
  setQuery,
}: {
  active: Genre;
  setActive: (g: Genre) => void;
  query: string;
  setQuery: (q: string) => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20">
      <div className="mx-auto w-[min(860px,92vw)] place-items-start">
        {/* Chips */}
        <div className="pointer-events-auto mb-2 flex flex-wrap items-center justify-center gap-2 ">
          {genres.map((g) => {
            const icon = g !== "All" ? GENRE_ICONS[g] : undefined;
            return (
              <button
                key={g}
                onClick={() => setActive(g)}
                className={[
                  "rounded-[9px]",
                  "border border-[#9E9E9E57]",
                  "bg-[#303030] bg-no-repeat bg-clip-padding",
                  "opacity-100 backdrop-blur-[50px]",
                  "px-3 py-1 text-sm transition flex items-center gap-2",
                  active === g ? "bg-white text-[#A6A6A6]" : "text-white/90 hover:bg-white/20",
                ].join(" ")}
              >
                {icon && (
                  <img
                    src={icon}
                    alt=""
                    className="h-4 w-4 object-contain opacity-90"
                    draggable={false}
                  />
                )}
                <span>{g}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div
          className="
            pointer-events-auto flex w-full items-center gap-3
            border border-[#9E9E9E57] rounded-2xl
            bg-[#171717fb] py-4 px-4
            backdrop-blur-[30px]
          "
          style={{ backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)" }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a title, author, or genre..."
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-white/70"
          />
          <div className="flex items-center gap-3">
            <img src={ICONS.sparkle} alt="" className="h-6 w-6 opacity-90" draggable={false} />
            <img src={ICONS.mic}     alt="" className="h-6 w-6 opacity-90" draggable={false} />
            <img src={ICONS.send}    alt="" className="h-6 w-6 opacity-90" draggable={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
