"use client";

import { useEffect, useMemo, useState } from "react";

import type { Book, Genre } from "@/types/books";
import { genres } from "@/types/books";
import PannableBooksWall from "@/components/books/PannableBooksWall";
import BottomControls from "@/components/books/BottomControls";

/* -------------------- DEMO DATA -------------------- */
const coverPool = [
  "https://picsum.photos/seed/a/400/600",
  "https://picsum.photos/seed/b/400/600",
  "https://picsum.photos/seed/c/400/600",
  "https://picsum.photos/seed/d/400/600",
  "https://picsum.photos/seed/e/400/600",
  "https://picsum.photos/seed/f/400/600",
];

const booksFull: Book[] = Array.from({ length: 400 }, (_, i) => {
  const g = genres[(i % (genres.length - 1)) + 1] as Genre; // skip "All" for assignment
  return {
    id: String(i + 1),
    cover: coverPool[i % coverPool.length],
    title: `The Book #${i + 1}`,
    author: `Author ${((i % 12) + 1).toString().padStart(2, "0")}`,
    genre: g,
  };
});

export default function BooksPage() {
  const [active, setActive] = useState<Genre>("All");
  const [query, setQuery] = useState("");

  const books = useMemo(() => {
    const q = query.trim().toLowerCase();
    return booksFull.filter((b) => {
      const genreOk = active === "All" ? true : b.genre === active;
      const searchOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q);
      return genreOk && searchOk;
    });
  }, [active, query]);

  useEffect(() => {
    document.body.style.overscrollBehavior = "none";
    return () => {
      document.body.style.overscrollBehavior = "";
    };
  }, []);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden text-white"
      style={{
        background:
          "transparent linear-gradient(150deg, #000000 0%, #303030 100%) 0% 0% no-repeat padding-box",
            
      }}
       >
      <PannableBooksWall books={books} />
      <BottomControls
        active={active}
        setActive={setActive}
        query={query}
        setQuery={setQuery}
      />
    </main>
  );
}
