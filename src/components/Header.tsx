'use client';
import { useRouter } from "next/navigation";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, XCircle } from '@deemlol/next-icons';

type TabId = 'coffee' | 'flowers' | 'books';


const NAV: Array<{
  id: TabId;
  alt: string;
  href: { pathname: string; hash?: string };
}> = [
  { id: 'coffee',  alt: 'Coffee',  href: { pathname: '/coffee' } },
  { id: 'flowers', alt: 'Flowers', href: { pathname: '/flowers' } },
  { id: 'books',   alt: 'Books',   href: { pathname: '/books' } },
];

// icon files you provide in /public/icons
const ICONS: Record<TabId, { active: string; inactive: string }> = {
  coffee:  { active: '/icons/Coffee_white.png',  inactive: '/icons/Coffee_grey.png'  },
  flowers: { active: '/icons/flower_white.png',  inactive: '/icons/flower_grey.png'  },
  books:   { active: '/icons/book_white.png',    inactive: '/icons/book_grey.png'    },
};

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hash, setHash] = useState<string>('');
 const router = useRouter();
  useEffect(() => {
    const update = () => setHash(window.location.hash.replace('#', ''));
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  const isActive = (id: TabId) => {
    if (id === 'coffee') return pathname?.includes('/coffee');
    if (id === 'flowers') return pathname?.includes('/flowers');
    if (id === 'books') return pathname?.includes('/books');
    return false;
  };

  const IconLink = ({
    id,
    alt,
    size, // { w, h }
    className = '',
  }: {
    id: TabId;
    alt: string;
    size: { w: number; h: number };
    className?: string;
  }) => {
    const active = isActive(id);
    const src = active ? ICONS[id].active : ICONS[id].inactive;

    return (
      <Link
        href={NAV.find(n => n.id === id)!.href}
        prefetch
        onClick={() => setIsMenuOpen(false)}
        aria-label={alt}
        aria-current={active ? 'page' : undefined}
        className={`transition-all duration-300 ${active ? 'drop-shadow-lg' : 'opacity-60'} ${className}`}
      >
        <Image src={src} alt={alt} width={size.w} height={size.h} priority />
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md ">
      <div className="container mx-auto px-5 py-2 sm:px-6 lg:px-8">
        {/* make the header rows a 3-col grid (left / center / right) */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 lg:h-20">
          {/* Left: logo + mini icons */}
          <div className="flex items-center space-x-4 ">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2 mb-1">
                <IconLink id="coffee"  alt="Coffee"  size={{ w: 16, h: 16 }} />
                <IconLink id="flowers" alt="Flowers" size={{ w: 16, h: 16 }} />
                <IconLink id="books"   alt="Books"   size={{ w: 16, h: 16 }} />
              </div>
              <h1>
      <button
        onClick={() => router.push("/")}
        aria-label="Home"
        className="cursor-pointer"
      >
        <Image
          src="/icons/triologo.png"
          alt="Trio"
          width={100}
          height={100}
          priority
        />
      </button>
    </h1>
            </div>
          </div>

          {/* Center (desktop) */}
          <div className="hidden md:grid place-items-center">
            <nav>
              <div className="flex items-center gap-10 bg-[#303030] rounded-full px-5 py-2">
                <IconLink id="coffee"  alt="Coffee"  size={{ w: 20, h: 20 }} />
                <IconLink id="flowers" alt="Flowers" size={{ w: 16, h: 16 }} />
                <IconLink id="books"   alt="books"   size={{ w: 16, h: 16 }} />
              </div>
            </nav>
          </div>

          {/* Right */}
          <div className="flex items-center space-x-4 justify-end">
            <button className="p-3 text-white hover:bg-white/10 bg-[#303030] rounded-full transition-colors">
              <Image src="/icons/cart.svg" alt="Cart" width={20} height={20} />
            </button>
            <button className="hidden md:inline-block bg-[#303030] text-white px-5 py-2 font-bebas-neue rounded-full text-lg font-medium transition-colors">
              SUBSCRIPTION
            </button>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
            >
              {isMenuOpen ? <XCircle size={24} color="#FFFFFF" /> : <Menu size={24} color="#FFFFFF" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {isMenuOpen && (
          <div id="mobile-nav" className="md:hidden bg-black/95 backdrop-blur-md rounded-lg mt-7 p-4 space-y-4">
            <div className="flex items-center justify-center gap-4 py-2">
              <IconLink id="coffee"  alt="Coffee"  size={{ w: 20, h: 20 }} />
              <IconLink id="flowers" alt="Flowers" size={{ w: 20, h: 20 }} />
              <IconLink id="books"   alt="books"   size={{ w: 20, h: 20 }} />
            </div>
            <button className="w-full bg-[#303030] text-white py-2 rounded-full text-sm font-medium transition-colors">
              SUBSCRIPTION
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
