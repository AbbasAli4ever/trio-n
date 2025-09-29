"use client";

import { useState, useCallback } from "react";
import { Star, Heart, Plus, Minus, ShoppingCart } from "@deemlol/next-icons";
import Badge from "@/components/ui/badge";
import GenericButton from "@/components/ui/button";
import ProductCard from "@/components/coffee/ProductCard";
import { useCartStore } from "@/store/useCartStore";

// Static data can live at module scope (no hooks here)
const filters = [
  { name: "Coffee", value: "coffee" },
  { name: "Tea", value: "tea" },
  { name: "Snacks", value: "snacks" },
];

const products = [
  {
    id: 1,
    name: "Espresso Romano",
    description: "Rich, bold espresso with a twist of lemon zest.",
    rating: 4.8,
    time: 2,
    originalPrice: 6.75,
    currentPrice: 4.5,
    tags: ["strong", "citrus", "classic"],
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png",
    category: "coffee",
    slug: "espresso-romano",
    featured: true,
  },
  {
    id: 2,
    name: "Matcha Latte",
    description: "Smooth Japanese matcha blended with creamy milk.",
    rating: 4.6,
    time: 5,
    originalPrice: 7.5,
    currentPrice: 6.25,
    tags: ["green", "healthy", "energizing"],
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png",
    category: "tea",
    slug: "matcha-latte",
  },
  {
    id: 3,
    name: "Chocolate Muffin",
    description: "Soft, rich muffin with gooey chocolate chips inside.",
    rating: 4.3,
    time: 10,
    originalPrice: 4.99,
    currentPrice: 3.5,
    tags: ["sweet", "baked", "snack"],
    image: "/images/QmqcvN0y5xaVCxfwPsP53mxXG8@2x.png",
    category: "snacks",
    slug: "chocolate-muffin",
  },
];

const productImages = [
  "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2711959/pexels-photo-2711959.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600",
];

const features = [
  { label: "100% Arabica Beans", position: "top-left" },
  { label: "Freshly Roasted", position: "top-right" },
  { label: "Ethically Sourced", position: "bottom-left" },
  { label: "Small Batch", position: "bottom-right" },
];

export default function Product() {
  // ✅ hooks inside component
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);

  // Select actions individually (stable)
  const addItem = useCartStore((s) => s.addItem);
  const open = useCartStore((s) => s.open);

  const price = 24.99;
  const originalPrice = 32.99;
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = useCallback(() => {
    const id = `premium-arabica-${selectedImage}`;
    addItem({
      id,
      title: "Premium Arabica Coffee Blend",
      price,
      qty: quantity,
      image: productImages[selectedImage],
      slug: "espresso-romano",
    });
    open();
  }, [addItem, open, price, quantity, selectedImage]);

  const handleBuyNow = useCallback(() => {
    handleAddToCart();
    // navigate to checkout if you want
  }, [handleAddToCart]);

  return (
    <div className="bg-[#9268AF] ">
      <div className="min-h-screen bg-black text-white rounded-b-[80px] py-35">
        <div className="container mx-auto px-4 py-8 lg:py-16 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 ">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-800 rounded-2xl overflow-hidden group">
                <img
                  src={productImages[selectedImage]}
                  alt="Premium Arabica Coffee Blend"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex gap-3 justify-center lg:justify-center">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-full h-full rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? "border-purple-500 scale-105"
                        : "border-gray-600 hover:border-gray-500 hover:scale-102"
                    }`}
                  >
                    <img src={image} alt={`Product view ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-[#F2E1D3] font-bebas-neue text-2xl md:text-3xl lg:text-5xl mb-4 leading-tight">
                    Premium Arabica Coffee Blend
                  </h1>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl md:text-3xl font-bold font-bebas-neue text-white">
                      ${price.toFixed(2)}
                    </span>
                    <span className="text-lg text-gray-400 line-through font-bebas-neue">
                      ${originalPrice.toFixed(2)}
                    </span>
                    <Badge className="bg-red-500 hover:bg-red-700">-{discount}% OFF</Badge>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={`${i < 4 ? "text-[#9268AF] fill-[#9268AF]" : "text-gray-600"}`}
                        />
                      ))}
                    </div>
                    <span className="text-md text-[#A1A1A1]">4.8 (247 reviews)</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="text-[#A1A1A1] hover:text-white p-3 rounded-full border border-[#FFFFFF1A] bg-[#0A0A0A]"
                >
                  <Heart size={24} className={isFavorited ? "fill-red-500 text-red-500" : ""} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Organic", "Fair Trade", "Medium Roast", "Single Origin"].map((t) => (
                  <Badge key={t} textColor="[#A1A1A1]" rounded="full" className="bg-[#262626]">
                    {t}
                  </Badge>
                ))}
              </div>

              <div>
                <h3 className="text-lg font-normal mb-3">Description</h3>
                <p className="text-[#A1A1A1] leading-relaxed">
                  Experience the rich, full-bodied flavor of our Premium Arabica Coffee Blend. Sourced from the finest
                  coffee farms in Colombia and Ethiopia, this expertly roasted blend delivers notes of chocolate,
                  caramel, and citrus with a smooth, balanced finish. Perfect for both espresso and drip brewing methods.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-normal mb-4">Features</h3>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="bg-[#26262680] rounded-[15px] p-4 text-center transition-colors duration-300">
                      <span className="text-md text-[#FAFAFA]">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex gap-5">
                <label className="block text-md font-medium my-auto">Quantity:</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-[#FFFFFF1A] rounded-lg">
                    <button onClick={decrementQuantity} className="h-10 w-10 flex justify-center items-center text-gray-400 hover:text-white hover:bg-gray-800">
                      <Minus size={16} />
                    </button>
                    <span className="py-2 min-w-[60px] text-center font-medium">{quantity}</span>
                    <button onClick={incrementQuantity} className="h-10 w-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="space-y-2 pt-4">
                <GenericButton
                  bgColor="#9268AF"
                  textColor="white"
                  icon={<ShoppingCart size={20} />}
                  iconPosition="left"
                  text={`Add to Cart - $${(price * quantity).toFixed(2)}`}
                  onClick={handleAddToCart}
                  width="full"
                />
                <GenericButton
                  bgColor="#0A0A0A"
                  textColor="white"
                  borderColor="#FFFFFF26"
                  iconPosition="left"
                  text="Buy Now"
                  onClick={handleBuyNow}
                  width="full"
                />
              </div>
            </div>
          </div>

          {/* Recommended */}
          <div className="mt-30">
            <h1 className="text-[#F2E1D3] font-bebas-neue text-6xl">Recommended Products</h1>
            <div className="mx-auto mb-16 mt-15">
              <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} filters={filters} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
