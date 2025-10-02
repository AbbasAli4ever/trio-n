"use client";

import { useEffect, useRef, useState } from "react";
import type { Book } from "@/types/books";
import BookDialog, { type Rect } from "@/components/books/BookDialog";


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

  // overlay state
  const [openBook, setOpenBook] = useState<Book | null>(null);
  const [fromRect, setFromRect] = useState<Rect | null>(null);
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
      const nextX = clamp(target.current.x - e.deltaX * WHEEL_SPEED, bounds.current.minX, bounds.current.maxX);
      const nextY = clamp(target.current.y - e.deltaY * WHEEL_SPEED, bounds.current.minY, bounds.current.maxY);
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

    useEffect(() => {
    setMounted(true);
  }, []);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [imagePosition, setImagePosition] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
    const coverRef = useRef<HTMLImageElement | null>(null);
  const [mounted, setMounted] = useState(false);

 
    const handleOpen = (book: Book, el: HTMLDivElement | null) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    setFromRect({ x: r.left, y: r.top, w: r.width, h: r.height });
    setOpenBook(book);
  };

  const handleClose = () => {
    setOpenBook(null);
    setFromRect(null);
  };


  // GRID layout
  const CARD_W = 180;
  const CARD_H = 280;
  const COLS = 24;
  const GAP = 44;

  // open handlers (capture origin rect for FLIP)

  // ESC to close
  useEffect(() => {
    if (!openBook) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openBook]);

  return (
    <>
      <div
        ref={wallRef}
         className="
    absolute top-0 left-0 z-0 grid
    gap-6 sm:gap-8
    grid-cols-[repeat(auto-fill,minmax(120px,1fr))]
    sm:grid-cols-[repeat(auto-fill,minmax(140px,1fr))]
    md:grid-cols-[repeat(auto-fill,minmax(170px,1fr))]
    lg:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]
    xl:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]
  "
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(110px, 1fr))`, // Adjust columns dynamically
          padding: "64px",
          cursor: panningEnabled ? "grab" : "default",
          willChange: "transform",
          userSelect: "none",
          backgroundColor:"#0c0c0c"
        }}
      >
         {books.map((b) => (
          <BookCard key={b.id} book={b} onOpen={handleOpen} />
        ))}
      </div>

      <BookDialog book={openBook} fromRect={fromRect} onClose={handleClose} />
    </>
  );
}

function BookCard({
  book,
  onOpen,
}: {
  book: Book;
  onOpen: (book: Book, el: HTMLDivElement | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  function handleImageClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>): void {
    throw new Error("Function not implemented.");
  }


  return (
    <div
      ref={cardRef}
      className="group relative select-none h-full w-full overflow-visible transition-transform duration-300 ease-out origin-top-left hover:scale-[1.10]"
      title={`${book.title} — ${book.author}`}
      onClick={() => onOpen(book, cardRef.current)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(book, cardRef.current)}
    >
      <div className="flex h-full w-full flex-col">
        <div className="flex-1 overflow-hidden" >
          {/* Responsive image */}
          <img
            src={book.cover}
            alt={book.title}
            loading="lazy"
            className="block w-full h-auto object-cover sm:w-[150px] md:w-[180px] lg:w-[200px] xl:w-[220px]"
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

