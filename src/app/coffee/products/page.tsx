"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowLeft, ArrowRight, Clock, Grid, Layout, List, Search } from "@deemlol/next-icons";
import Link from "next/link";
import ProductCard from "@/components/coffee/ProductCard";

interface Product {
    id: number;
    name: string;
    description: string;
    rating: number;
    time: number;
    originalPrice: number;
    currentPrice: number;
    tags: string[];
    image: string;
    featured?: boolean;
    category: string;
    slug: string;
}

const products: Product[] = [
    { id: 1, name: "ESPRESSO ROMANO", description: "Rich, bold espresso with a twist of lemon zest", rating: 4.8, time: 2, originalPrice: 6.75, currentPrice: 4.5, tags: ["strong", "citrus", "classic"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", featured: true, category: "espresso", slug: "espresso-romano" },
    { id: 2, name: "VANILLA LATTE", description: "Smooth espresso with steamed milk and vanilla syrup", rating: 4.6, time: 4, originalPrice: 6.75, currentPrice: 5.25, tags: ["sweet", "creamy", "vanilla"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", category: "latte", slug: "vanilla-latte" },
    { id: 3, name: "COLD BREW", description: "Smooth, refreshing cold-brewed coffee served over ice", rating: 4.7, time: 1, originalPrice: 6.75, currentPrice: 4.75, tags: ["cold", "smooth", "refreshing"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", featured: true, category: "coldbrew", slug: "cold-brew" },
    { id: 4, name: "CAPPUCCINO", description: "Perfect balance of espresso, steamed milk, and foam", rating: 4.9, time: 3, originalPrice: 6.75, currentPrice: 4.95, tags: ["balanced", "foamy", "classic"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", category: "cappuccino", slug: "cappuccino" },
    { id: 5, name: "MOCHA DELIGHT", description: "Rich chocolate and espresso blend with whipped cream", rating: 4.5, time: 4, originalPrice: 6.75, currentPrice: 5.75, tags: ["chocolate", "sweet", "indulgent"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", featured: true, category: "mocha", slug: "mocha-delight" },
    { id: 6, name: "AMERICANO", description: "Espresso shots with hot water for a clean, strong taste", rating: 4.4, time: 2, originalPrice: 6.75, currentPrice: 3.95, tags: ["strong", "clean", "simple"], image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png", category: "americano", slug: "americano" },
];

const categories = [
    { name: "COFFEE", image: "/images/sm-coffeecup.png" },
    { name: "DRINKS", image: "/images/drink.png" },
    { name: "SANDWICH", image: "/images/sm-sandwitch.png" },
    { name: "DESSERT", image: "/images/cupcake.png" },
];

interface Filter {
    name: string;
    value: string;
}

const filters: Filter[] = [
    { name: "All", value: "all" },
    { name: "Espresso", value: "espresso" },
    { name: "Latte", value: "latte" },
    { name: "Cold Brew", value: "coldbrew" },
    { name: "Cappuccino", value: "cappuccino" },
    { name: "Mocha", value: "mocha" },
    { name: "Americano", value: "americano" },
];

const TRIOMenu = () => {
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list" | "compact">("grid");
    const [currentPage, setCurrentPage] = useState(1);

    // Filtered Products based on category and search query
    const filteredProducts = products.filter((product) => {
        const matchesFilter = activeFilter === "all" || product.category === activeFilter;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Handling the search query
    const onSearch = (e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value);
    const heroStyle = {
        backgroundImage: 'url("/images/Group1572.svg"), url("/images/Group1573.svg")',
        backgroundPosition: 'left center, right center',
        backgroundSize: '27% 27%',
        paddingBottom: '140px',
       
        backgroundRepeat: 'no-repeat',

    };
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <div className="relative  container justify-center mx-auto text-center py-[40%]  sm:py-[10%] md:py-[20%] lg:py-[12%]" style={heroStyle}>
                <h1 className="text-7xl lg:text-[9rem] sm:text-[10rem] md:text-[6rem] text-[#F2E1D3]  tracking-tight font-bebas-neue font-light mt-9">TRIO MENU</h1>
                <p className="text-gray-400 text-lg mb-8">Discover our carefully crafted Menu</p>

                <div className="max-w-xl w-xs sm:w-[20%] md:w-md lg:w-full bg-[#0A0A0A] rounded-full  border border-[#FFFFFF1A] text-[#A1A1A1] mx-auto relative py-3 pl-6  ">
                    <input
                        type="text"
                        placeholder="Search for espresso..."
                        value={searchQuery}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                        className="w-full ext-lg placeholder-[#A1A1A1] outline-none"
                    />
                    <button
                        aria-label="Search"
                        className="absolute right-2 top-1.5  rounded-full px-2 py-2   bg-[#F2E1D3] hover:bg-[#F2E1D3] transition"
                    >
                        <Search size={18} color="black" />
                    </button>
                </div>
            </div>

            {/* Category Cards */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
   
                    {categories.map((category, idx) => (
                        <div key={idx} className="relative group cursor-pointer">
                            <div className="bg-[#000000]  mt-8 rounded-lg p-2 h-23 flex items-center justify-between hover:bg-gray-800 transition-colors border border-[#FFFFFF26]">
                                <div className="flex items-center space-x-4">
                                    <div className="w-full h-full rounded overflow-hidden relative mt-[-100px]">
                                        <Image
                                            src={category.image}
                                            alt={category.name}
                                            className="object-cover"
                                            width={200}
                                            height={200}
                                        />
                                    </div>
                                    <span className=" text-[23px] pr-4 lg:text-4xl md:text-3xl sm:text-4xl font-bebas-neue">{category.name}</span>
                                </div>
                                <div className="rounded-[4px] flex mt-auto p-1 bg-[#9268AF]">
                                    <ArrowDownRight size={18} color="#FFFFFF" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filters + View toggle */}
            <div className="max-w-7xl mx-auto px-4 mb-8">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    {/* Filter tabs */}
                    <div className="flex flex-wrap gap-2">
                        {filters.map((f) => {
                            const active = activeFilter === f.value;
                            return (
                                <button
                                    key={f.value}
                                    onClick={() => setActiveFilter(f.value)}
                                    className={`px-5 py-2 rounded-[8px] text-sm flex gap-3 transition border  ${active
                                        ? "bg-[#9268AF]  border-transparent"
                                        : "bg-[#FFFFFF0B] border-[#FFFFFF26] text-gray-300 hover:bg-gray-800"
                                        }`}
                                >
                                    {f.name}
                                </button>
                            );
                        })}
                    </div>

                    {/* View toggle */}
                    <div className="flex items-center gap-2 bg-[#171717] rounded-[9px] p-2">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`px-2.5 py-1.5 rounded-md text-sm transition  ${viewMode === "grid"
                                ? "bg-[#9268AF] hover:bg-[#9268AF] "
                                : "bg-transparent text-gray-300 hover:bg-gray-800"
                                }`}
                            aria-pressed={viewMode === "grid"}
                            aria-label="Grid view"
                            title="Grid view"
                        >
                            <Grid size={24} color="#FFFFFF" />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={`px-2.5 py-1.5 rounded-md text-sm transition  ${viewMode === "list"
                                ? "bg-[#9268AF] hover:bg-[#9268AF] "
                                : "bg-transparent  text-gray-300 hover:bg-gray-800"
                                }`}
                            aria-pressed={viewMode === "list"}
                            aria-label="List view"
                            title="List view"
                        >

                            <Layout size={24} color="#FFFFFF" />
                            {/* <Image src="/icons/list.png" alt="List view" width={16} height={16} /> */}
                        </button>
                        <button
                            onClick={() => setViewMode("compact")}
                            className={`px-2.5 py-1.5 rounded-md text-sm transition  ${viewMode === "compact"
                                ? "bg-[#9268AF] hover:bg-[#9268AF] "
                                : "bg-transparent  text-gray-300 hover:bg-gray-800"
                                }`}
                            aria-pressed={viewMode === "compact"}
                            aria-label="Compact view"
                            title="Compact view"
                        >
                            <List size={24} color="#FFFFFF" />
                        </button>
                    </div>
                </div>

                <p className="text-gray-400 text-sm mt-4">
                    Showing {filteredProducts.length} of {products.length} products
                </p>
            </div>

            {/* Product Grid */}

            {/* <div className="max-w-7xl mx-auto px-4 mb-16">
                <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : viewMode === "list" ? "grid-cols-1" : "grid-cols-2"}`}>
                    {filteredProducts.map((product) => (


                        <Link key={product.id} href={`/coffee/products/${product.slug}`} passHref>
                            <div
                                className="bg-[#171717] rounded-[10px] overflow-hidden hover:border-[#9268AF] transition-all duration-300 transform hover:scale-105 border border-gray-800 relative cursor-pointer"
                            >
                                {product.featured && (
                                    <span className="absolute top-3 right-3 z-10 bg-[#F2E1D3] text-black text-xs px-3 py-1 rounded">
                                        Featured
                                    </span>
                                )}

                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                        priority={product.featured === true}
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-[30px] font-bebas-neue">{product.name}</h3>
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-[#A1A1A1]">
                                            <span className="text-xs border border-[#FFFFFF1A] text-gray-300 px-2 py-0.5 rounded">
                                                {filters.find(filter => filter.value === product.category)?.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-1">
                                            <span className="text-lg text-[#9268AF]">★</span>
                                            <span className="text-sm font-medium text-white">{product.rating}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-[#A1A1A1]">
                                            <Clock size={18} color="#A1A1A1" />
                                            <span className="text-md">{product.time} min</span>
                                        </div>
                                        <div className="flex items-center space-x-2 font-bebas-neue">
                                            <span className="text-[#383838] line-through text-lg">
                                                ${product.originalPrice.toFixed(2)}
                                            </span>
                                            <span className="text-[#F2E1D3] text-[27px]">
                                                ${product.currentPrice.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {product.tags.map((tag, i) => (
                                            <span key={i} className="text-xs border border-[#FFFFFF1A] text-gray-300 px-2 py-0.5 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div> */}
            <div className="max-w-7xl mx-auto px-4 mb-16">
                <div
                    className={`grid gap-6 ${viewMode === "grid"
                            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                            : viewMode === "list"
                                ? "grid-cols-1"
                                : "grid-cols-2"
                        }`}
                >
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            filters={filters}
                        />
                    ))}
                </div>
            </div>

            {/* Pagination */}
            <div className="max-w-7xl mx-auto px-4 pb-16">
                <div className="flex justify-center items-center space-x-2">
                    <button
                        type="button"
                        className="p-2  rounded-full text-sm transition border bg-[#373737] border-gray-700 text-gray-300 hover:bg-gray-800"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous page"
                        title="Previous page"
                    >
                        <ArrowLeft size={18} color="#9268AF" opacity={0.5} />
                    </button>

                    {[1, 2, 3, 4, 5].map((page) => {
                        const active = page === currentPage;
                        return (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-1.5 rounded-full text-sm transition border ${active
                                    ? "bg-[#9268AF] hover:bg-[#9268AF] border-transparent"
                                    : "bg-[#373737] border-gray-700 text-gray-300 hover:bg-gray-800"
                                    }`}
                                aria-current={active ? "page" : undefined}
                            >
                                {page}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        className="p-2 rounded-full text-sm transition border  bg-[#373737] border-[#9268AF] text-gray-300 hover:bg-gray-800"
                        onClick={() => setCurrentPage((p) => Math.min(5, p + 1))}
                        aria-label="Next page"
                        title="Next page"
                    >
                        <ArrowRight size={18} color="#9268AF" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TRIOMenu;
