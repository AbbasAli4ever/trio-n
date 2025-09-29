'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

const ExperienceSection = () => {
  const router = useRouter();

  // Change these targets to your real product pages
  const goCoffee   = () => router.push('/coffee/products');
  const goDrinks   = () => router.push('/coffee/product/page');   // e.g. '/flowers/product-page'
  const goSandwich = () => router.push('/coffee/product/page');   // e.g. '/books/product-page'
  const goDessert  = () => router.push('/coffee/product/page');

  return (
    <section className="bg-black py-16 lg:py-24 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-20">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-[#F2E1D3] font-bebas-neue text-[28px] lg:text-[40px] xl:text-[58px] tracking-[2px] mb-3">
              EXPERIENCE UNMATCHED LUXURY
              <br />
              AND QUALITY AT TRIO
            </h2>
            <p className="text-[#F2E1D3]/70 text-base lg:text-lg leading-relaxed max-w-2xl">
              Indulge in an exquisite dining experience where every detail is crafted for your pleasure.
              At Trio, we prioritize quality ingredients and exceptional service to ensure your visit is
              nothing short of extraordinary.
            </p>
          </div>

          {/* Button navigates with router.push */}
          <button
            type="button"
            onClick={goCoffee}
            className="bg-[#9268AF] hover:bg-[#9268AF] text-[#F2E1D3] px-8 py-3 rounded-full font-medium transition-colors self-start"
          >
            Discover our Menu
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-24">
          <CategoryCard title="COFFEE"   img="/images/coffee@2x.png" width={180} height={180} onClick={goCoffee} />
          <CategoryCard title="DRINKS"   img="/images/drink.png"     width={200} height={200} onClick={goDrinks} />
          <CategoryCard title="SANDWICH" img="/images/sandwitch.png" width={260} height={260} onClick={goSandwich} />
          <CategoryCard title="DESSERT"  img="/images/cupcake.png"   width={260} height={260} onClick={goDessert} />
        </div>
      </div>
    </section>
  );
};

function CategoryCard({
  title,
  img,
  width,
  height,
  onClick,
}: {
  title: string;
  img: string;
  width: number;
  height: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative group bg-[#171717] rounded-[24px] p-6 h-[220px] flex items-end mt-20 transition-colors overflow-visible focus:outline-none focus:ring-2 focus:ring-[#9268AF]"
      aria-label={`Open ${title} product page`}
    >
      <h3 className="text-[#F2E1D3] text-6xl sm:text-7xl lg:text-8xl font-bebas-neue">
        {title}
      </h3>

      {/* Floating Image */}
      <span className="absolute -top-20 right-6 transition-transform duration-300 ease-out group-hover:-translate-y-5">
        <Image src={img} alt={title} width={width} height={height} className="object-contain" priority />
      </span>
    </button>
  );
}

export default ExperienceSection;
