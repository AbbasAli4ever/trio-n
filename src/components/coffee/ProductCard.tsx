// components/coffee/ProductCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock } from "@deemlol/next-icons";
import type { Product, Filter, ProductCardProps } from "@/types/product"; // or "@/types"

const ProductCard: React.FC<ProductCardProps> = ({ product, filters, variant = "default" }) => {
  const isMenu = variant === "menu";

  return (
    <Link href={`/coffee/products/${product.slug}`} className="contents">
      <div
        className={[
          "rounded-2xl overflow-hidden relative cursor-pointer transition-colors duration-300 group",
          !isMenu && "bg-[#171717] border border-gray-800 hover:border-[#9268AF] transform hover:scale-105",
          isMenu && "bg-gray-800/50 hover:bg-gray-800/70 border-0",
        ].join(" ")}
      >
        {/* Image */}
        <div className={isMenu ? "relative aspect-[4/3] overflow-hidden" : "relative h-48 overflow-hidden"}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={["object-cover transition-transform duration-500", isMenu ? "group-hover:scale-110" : ""].join(" ")}
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            priority={product.featured === true}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {isMenu ? (
            <>
              <h3 className="text-[#F2E1D3] font-bebas-neue text-2xl mb-1">
                ${product.currentPrice.toFixed(2)}
              </h3>
              <h4 className="text-[#F2E1D3] text-lg font-medium mb-2">{product.name}</h4>
              <p className="text-[#F2E1D3]/60 text-sm">{product.description}</p>
            </>
          ) : (
            <>
              <h3 className="text-[30px] font-bebas-neue text-white">{product.name}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[#A1A1A1]">
                  <span className="text-xs border border-[#FFFFFF1A] text-gray-300 px-2 py-0.5 rounded">
                    {filters.find((f: Filter) => f.value === product.category)?.name}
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
                {product.tags?.map((tag, i) => (
                  <span key={i} className="text-xs border border-[#FFFFFF1A] text-gray-300 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
