// "use client";

// import { useEffect, useRef, useState } from "react";
// import type { Book } from "@/types/books";

// const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

// export default function PannableBooksWall({ books }: { books: Book[] }) {
//   const wallRef = useRef<HTMLDivElement | null>(null);

//   // panning state
//   const target = useRef({ x: 0, y: 0 });
//   const render = useRef({ x: 0, y: 0 });
//   const velocity = useRef({ x: 0, y: 0 });
//   const dragging = useRef(false);
//   const last = useRef({ x: 0, y: 0 });

//   // bounds for clamping
//   const bounds = useRef({ minX: 0, maxX: 0, minY: 0, maxY: 0 });

//   const [, setTick] = useState(0);

//   // CONFIG — tweak as needed
//   const WALL_MULT_X = 1.6;
//   const WALL_MULT_Y = 1.6;
//   const EASE = 0.12;
//   const FRICTION = 0.9;
//   const WHEEL_SPEED = 0.8;

//   useEffect(() => {
//     const computeBounds = () => {
//       const vw = window.innerWidth;
//       const vh = window.innerHeight;
//       const wallW = Math.round(vw * WALL_MULT_X);
//       const wallH = Math.round(vh * WALL_MULT_Y);

//       if (wallRef.current) {
//         wallRef.current.style.width = `${wallW}px`;
//         wallRef.current.style.height = `${wallH}px`;
//       }

//       bounds.current.minX = -(wallW - vw);
//       bounds.current.maxX = 0;
//       bounds.current.minY = -(wallH - vh);
//       bounds.current.maxY = 0;

//       const startX = Math.round((bounds.current.minX + bounds.current.maxX) / 2);
//       const startY = Math.round((bounds.current.minY + bounds.current.maxY) / 2);
//       target.current.x = startX;
//       target.current.y = startY;
//       render.current.x = startX;
//       render.current.y = startY;

//       if (wallRef.current) {
//         wallRef.current.style.transform = `translate(${startX}px, ${startY}px)`;
//       }
//     };

//     computeBounds();
//     window.addEventListener("resize", computeBounds);
//     return () => window.removeEventListener("resize", computeBounds);
//   }, []);

//   useEffect(() => {
//     let raf = 0;
//     const loop = () => {
//       target.current.x += velocity.current.x;
//       target.current.y += velocity.current.y;

//       if (target.current.x < bounds.current.minX) {
//         target.current.x = bounds.current.minX; velocity.current.x = 0;
//       } else if (target.current.x > bounds.current.maxX) {
//         target.current.x = bounds.current.maxX; velocity.current.x = 0;
//       }
//       if (target.current.y < bounds.current.minY) {
//         target.current.y = bounds.current.minY; velocity.current.y = 0;
//       } else if (target.current.y > bounds.current.maxY) {
//         target.current.y = bounds.current.maxY; velocity.current.y = 0;
//       }

//       velocity.current.x *= FRICTION;
//       velocity.current.y *= FRICTION;
//       render.current.x += (target.current.x - render.current.x) * EASE;
//       render.current.y += (target.current.y - render.current.y) * EASE;

//       if (wallRef.current) {
//         wallRef.current.style.transform = `translate(${render.current.x}px, ${render.current.y}px)`;
//       }

//       setTick((t) => (t + 1) & 255);
//       raf = requestAnimationFrame(loop);
//     };
//     raf = requestAnimationFrame(loop);
//     return () => cancelAnimationFrame(raf);
//   }, []);

//   useEffect(() => {
//     const onWheel = (e: WheelEvent) => {
//       e.preventDefault();
//       const nextX = clamp(
//         target.current.x - e.deltaX * WHEEL_SPEED,
//         bounds.current.minX, bounds.current.maxX
//       );
//       const nextY = clamp(
//         target.current.y - e.deltaY * WHEEL_SPEED,
//         bounds.current.minY, bounds.current.maxY
//       );
//       velocity.current.x = nextX - target.current.x;
//       velocity.current.y = nextY - target.current.y;
//       target.current.x = nextX;
//       target.current.y = nextY;
//     };
//     window.addEventListener("wheel", onWheel, { passive: false });
//     return () => window.removeEventListener("wheel", onWheel);
//   }, []);

//   useEffect(() => {
//     const pos = (e: MouseEvent | TouchEvent) =>
//       "touches" in e
//         ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
//         : { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };

//     const onDown = (e: MouseEvent | TouchEvent) => {
//       dragging.current = true;
//       last.current = pos(e);
//       velocity.current = { x: 0, y: 0 };
//       if (wallRef.current) wallRef.current.style.cursor = "grabbing";
//     };
//     const onMove = (e: MouseEvent | TouchEvent) => {
//       if (!dragging.current) return;
//       const p = pos(e);
//       const dx = p.x - last.current.x;
//       const dy = p.y - last.current.y;
//       last.current = p;

//       const nextX = clamp(target.current.x + dx, bounds.current.minX, bounds.current.maxX);
//       const nextY = clamp(target.current.y + dy, bounds.current.minY, bounds.current.maxY);

//       velocity.current.x = nextX - target.current.x;
//       velocity.current.y = nextY - target.current.y;
//       target.current.x = nextX;
//       target.current.y = nextY;
//     };
//     const onUp = () => {
//       dragging.current = false;
//       if (wallRef.current) wallRef.current.style.cursor = "grab";
//     };

//     document.addEventListener("mousedown", onDown);
//     document.addEventListener("mousemove", onMove);
//     document.addEventListener("mouseup", onUp);
//     document.addEventListener("touchstart", onDown, { passive: true });
//     document.addEventListener("touchmove", onMove, { passive: true });
//     document.addEventListener("touchend", onUp);
//     return () => {
//       document.removeEventListener("mousedown", onDown);
//       document.removeEventListener("mousemove", onMove);
//       document.removeEventListener("mouseup", onUp);
//       document.removeEventListener("touchstart", onDown);
//       document.removeEventListener("touchmove", onMove);
//       document.removeEventListener("touchend", onUp);
//     };
//   }, []);

//   // GRID layout
//   const CARD_W = 180;
//   const CARD_H = 280;
//   const COLS = 24;
//   const GAP = 44;

//   return (
//     <div
//       ref={wallRef}
//       className="absolute top-0 left-0 z-0 grid"
//       style={{
//         gridTemplateColumns: `repeat(${COLS}, ${CARD_W}px)`,
//         gridAutoRows: `${CARD_H}px`,
//         gap: `${GAP}px`,
//         padding: "64px",
//         cursor: "grab",
//         willChange: "transform",
//       }}
//     >
//       {books.map((b) => (
//         <div
//           key={b.id}
//           className="
//             group select-none h-full w-full overflow-visible
//             transition-transform duration-300 ease-out origin-top-left
//             hover:scale-[1.10] will-change-transform
//           "
//           title={`${b.title} — ${b.author}`}
//         >
//           <div className="flex h-full w-full flex-col">
//             <div className="flex-1 overflow-hidden">
//               <img src={b.cover} alt={b.title} loading="lazy" className="block h-full w-full object-cover" />
//             </div>
//             <div className="py-2 ">
//               <h3 className="text-[12px] font-medium leading-tight truncate">{b.title}</h3>
//               <p className="mt-0.5 text-[10px] text-white/70 truncate">{b.author}</p>
//             </div>
//           </div>
//           <div className="pointer-events-none absolute inset-0 group-hover:z-20" />
//         </div>
//       ))}
//     </div>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import type { Book } from "@/types/books";
import { Facebook, Instagram, Minus, Plus, Twitter } from "@deemlol/next-icons";
interface AnimatedOverlayProps {
  book: Book;
  from: Rect;
  onClose: () => void;
}
type Rect = { x: number; y: number; w: number; h: number };

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function PannableBooksWall({ books }: { books: Book[] }) {
  const wallRef = useRef<HTMLDivElement | null>(null);

  // panning state
  const target = useRef({ x: 0, y: 0 });
  const render = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const bounds = useRef({ minX: 0, maxX: 0, minY: 0, maxY: 0 });

  const [, setTick] = useState(0);

  // OPEN STATE (animated overlay)
  const [openBook, setOpenBook] = useState<Book | null>(null);
  const [fromRect, setFromRect] = useState<Rect | null>(null);

  // Disable panning when overlay is open
  const panningEnabled = !openBook;

  // CONFIG
  const WALL_MULT_X = 1.6;
  const WALL_MULT_Y = 1.6;
  const EASE = 0.12;
  const FRICTION = 0.9;
  const WHEEL_SPEED = 0.8;

  useEffect(() => {
    const computeBounds = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const wallW = Math.round(vw * WALL_MULT_X);
      const wallH = Math.round(vh * WALL_MULT_Y);

      if (wallRef.current) {
        wallRef.current.style.width = `${wallW}px`;
        wallRef.current.style.height = `${wallH}px`;
      }

      bounds.current.minX = -(wallW - vw);
      bounds.current.maxX = 0;
      bounds.current.minY = -(wallH - vh);
      bounds.current.maxY = 0;

      const startX = Math.round((bounds.current.minX + bounds.current.maxX) / 2);
      const startY = Math.round((bounds.current.minY + bounds.current.maxY) / 2);
      target.current.x = startX;
      target.current.y = startY;
      render.current.x = startX;
      render.current.y = startY;

      if (wallRef.current) {
        wallRef.current.style.transform = `translate(${startX}px, ${startY}px)`;
      }
    };

    computeBounds();
    window.addEventListener("resize", computeBounds);
    return () => window.removeEventListener("resize", computeBounds);
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (panningEnabled) {
        target.current.x += velocity.current.x;
        target.current.y += velocity.current.y;

        if (target.current.x < bounds.current.minX) {
          target.current.x = bounds.current.minX; velocity.current.x = 0;
        } else if (target.current.x > bounds.current.maxX) {
          target.current.x = bounds.current.maxX; velocity.current.x = 0;
        }
        if (target.current.y < bounds.current.minY) {
          target.current.y = bounds.current.minY; velocity.current.y = 0;
        } else if (target.current.y > bounds.current.maxY) {
          target.current.y = bounds.current.maxY; velocity.current.y = 0;
        }

        velocity.current.x *= FRICTION;
        velocity.current.y *= FRICTION;
        render.current.x += (target.current.x - render.current.x) * EASE;
        render.current.y += (target.current.y - render.current.y) * EASE;
      }

      if (wallRef.current) {
        wallRef.current.style.transform = `translate(${render.current.x}px, ${render.current.y}px)`;
      }

      setTick((t) => (t + 1) & 255);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [panningEnabled]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!panningEnabled) return;
      e.preventDefault();
      const nextX = clamp(
        target.current.x - e.deltaX * WHEEL_SPEED,
        bounds.current.minX, bounds.current.maxX
      );
      const nextY = clamp(
        target.current.y - e.deltaY * WHEEL_SPEED,
        bounds.current.minY, bounds.current.maxY
      );
      velocity.current.x = nextX - target.current.x;
      velocity.current.y = nextY - target.current.y;
      target.current.x = nextX;
      target.current.y = nextY;
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [panningEnabled]);

  useEffect(() => {
    const pos = (e: MouseEvent | TouchEvent) =>
      "touches" in e
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
        : { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };

    const onDown = (e: MouseEvent | TouchEvent) => {
      if (!panningEnabled) return;
      dragging.current = true;
      last.current = pos(e);
      velocity.current = { x: 0, y: 0 };
      if (wallRef.current) wallRef.current.style.cursor = "grabbing";
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!panningEnabled || !dragging.current) return;
      const p = pos(e);
      const dx = p.x - last.current.x;
      const dy = p.y - last.current.y;
      last.current = p;

      const nextX = clamp(target.current.x + dx, bounds.current.minX, bounds.current.maxX);
      const nextY = clamp(target.current.y + dy, bounds.current.minY, bounds.current.maxY);

      velocity.current.x = nextX - target.current.x;
      velocity.current.y = nextY - target.current.y;
      target.current.x = nextX;
      target.current.y = nextY;
    };
    const onUp = () => {
      if (!panningEnabled) return;
      dragging.current = false;
      if (wallRef.current) wallRef.current.style.cursor = "grab";
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchstart", onDown, { passive: true });
    document.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onUp);
    };
  }, [panningEnabled]);

  // GRID layout
  const CARD_W = 180;
  const CARD_H = 280;
  const COLS = 24;
  const GAP = 44;

  // --- open handlers (capture origin rect for FLIP) ---
  const handleOpen = (book: Book, el: HTMLDivElement | null) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    setFromRect({ x: r.left, y: r.top, w: r.width, h: r.height });
    setOpenBook(book);
  };

  const handleClose = () => setOpenBook(null);

  // ESC to close
  useEffect(() => {
    if (!openBook) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openBook]);

  return (
    <>
      <div
        ref={wallRef}
        className="absolute top-0 left-0 z-0 grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, ${CARD_W}px)`,
          gridAutoRows: `${CARD_H}px`,
          gap: `${GAP}px`,
          padding: "64px",
          cursor: panningEnabled ? "grab" : "default",
          willChange: "transform",
          userSelect: "none",
        }}
      >
        {books.map((b) => (
          <BookCard
            key={b.id}
            book={b}
            onOpen={handleOpen}
          />
        ))}
      </div>

      {/* Animated overlay */}
      {openBook && fromRect && (
        <AnimatedOverlay
          book={openBook}
          from={fromRect}
          onClose={handleClose}
        />
      )}
    </>
  );
}

/* --------------------------- Card --------------------------- */
function BookCard({
  book,
  onOpen,
}: {
  book: Book;
  onOpen: (book: Book, el: HTMLDivElement | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={cardRef}
      className="
        group relative select-none h-full w-full overflow-visible
        transition-transform duration-300 ease-out origin-top-left
        hover:scale-[1.10]
      "
      title={`${book.title} — ${book.author}`}
      onClick={() => onOpen(book, cardRef.current)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(book, cardRef.current)}
    >
      <div className="flex h-full w-full flex-col">
        <div className="flex-1 overflow-hidden ">
          <img
            src={book.cover}
            alt={book.title}
            loading="lazy"
            className="block h-full w-full object-cover"
          />
        </div>
        <div className="py-2">
          <h3 className="text-[12px] font-medium leading-tight truncate">{book.title}</h3>
          <p className="mt-0.5 text-[10px] text-white/70 truncate">{book.author}</p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 group-hover:z-20" />
    </div>
  );
}


function AnimatedOverlay({ book, from, onClose }: AnimatedOverlayProps) {
  const coverRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setMounted(true);
    const cover = coverRef.current!;
    const panel = panelRef.current!;
    const target = cover.getBoundingClientRect();

    const scaleX = from.w / target.width;
    const scaleY = from.h / target.height;
    const translateX = from.x - target.left;
    const translateY = from.y - target.top;

    cover.animate(
      [
        { transform: `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`, borderRadius: '8px' },
        { transform: 'translate(0,0) scale(1,1)', borderRadius: '12px' },
      ],
      { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
    );

    panel.animate(
      [{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0)' }],
      { duration: 280, easing: 'ease-out', fill: 'both', delay: 80 }
    );
  }, [from]);

  const handleClose = () => {
    const cover = coverRef.current!;
    const target = cover.getBoundingClientRect();

    const scaleX = from.w / target.width;
    const scaleY = from.h / target.height;
    const translateX = from.x - target.left;
    const translateY = from.y - target.top;

    const anim = cover.animate(
      [
        { transform: 'translate(0,0) scale(1,1)' },
        { transform: `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})` },
      ],
      { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
    );

    const backdrop = document.getElementById('books-overlay-backdrop');
    backdrop?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-in', fill: 'forwards' });

    anim.onfinish = onClose;
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className="fixed inset-0 z-50  flex items-center justify-center ">
      <div
        id="books-overlay-backdrop"
        className="absolute inset-0  backdrop-blur-md "
        onClick={handleClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative z-10 mx-auto container bg-[#303030] border border-white/10 rounded-xl overflow-hidden shadow-2xl "
        style={{ pointerEvents: mounted ? 'auto' : 'none' }}
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/10 px-3 py-1 text-xs text-white hover:bg-white/20 transition-colors"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex w-full items-center justify-center bg-[#00000082] p-20">
          <div ref={coverRef} className="relative w-full overflow-hidden bg-black ">
            <img
              src={book.cover}
              alt={book.title}
              className="h-full w-full   object-cover"
            />
          </div>

          <div className="flex w-full flex-col pl-15 mb-auto text-white">
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug">
              {book.title}
            </h2>
            <p className="mt-2 text-sm text-white/70">Author: {book.author}</p>

            <p className="mt-6 text-xl md:text-2xl font-bold">Rs. {book.price}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex h-9 w-24 items-center justify-between rounded-full border border-white/20 px-3">
                <button
                  onClick={handleDecrement}
                  className="text-white/70 hover:text-white transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="text-white/70 hover:text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <button className="rounded-full bg-[#8F6BC5] px-6 py-2 text-sm font-medium hover:opacity-90 transition-opacity">
                Add to Cart
              </button>
            </div>

            <div className="mt-8 space-y-2 text-sm text-white/80">
              <div>
                <span className="font-medium">ISBN:</span> {book.isbn}
              </div>
              <div>
                <span className="font-medium">Publisher:</span> {book.publisher}
              </div>
              <div>
                <span className="font-medium">Format:</span> {book.format} • {book.pages} pages
              </div>
              <div>
                <span className="font-medium">Language:</span> {book.language}
              </div>
              <div>
                <span className="font-medium">SKU:</span> {book.sku}
              </div>
              <div>
                <span className="font-medium">Categories:</span> {book.categories}
              </div>
              <div>
                <span className="font-medium">Tags:</span> {book.tags}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-white/70 text-sm">
              <button
                onClick={handleClose}
                className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20 transition-colors"
              >
                Go Back
              </button>
              <div className="flex gap-3">
                <button className="hover:text-white transition-colors" aria-label="Share on Facebook">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="hover:text-white transition-colors" aria-label="Share on Twitter">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="hover:text-white transition-colors" aria-label="Share on Instagram">
                  <Instagram className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

