'use client';

import Image from "next/image";

const ExperienceSection = () => {
  return (
    <section className="bg-black py-16 lg:py-24 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-20">
          <div className=" mb-8 lg:mb-0">
            <h2 className="text-[#F2E1D3] fline font-bebas-neue text-[28px] lg:text-[40px] xl:text-[58px] tracking-{2px}  mb-3">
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

          <button className="bg-[#9268AF] hover:bg-[#9268AF] text-[#F2E1D3] px-8 py-3 rounded-full font-medium transition-colors self-start">
            Discover our Menu
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-23">
          <CategoryCard
            title="COFFEE"
            img="/images/coffee@2x.png"
            width={180}
            height={180}
          />
          <CategoryCard
            title="DRINKS"
            img="/images/drink.png"
            width={200}
            height={200}
          />
          <CategoryCard
            title="SANDWICH"
            img="/images/sandwitch.png"
            width={260}
            height={260}
          />
          <CategoryCard
            title="DESSERT"
            img="/images/cupcake.png"
            width={260}
            height={260}
          />
        </div>
      </div>
    </section>
  );
};

const CategoryCard = ({
  title,
  img,
  width,
  height,
}: {
  title: string;
  img: string;
  width: number;
  height: number;
}) => {
  return (
    <div className="relative group bg-[#171717] rounded-[24px] p-6 
        h-[220px] flex items-end mt-20 
        transition-colors 
        overflow-visible">
      {/* Title aligned left */}
      <h3
        className="text-[#F2E1D3] text-6xl font-light "
        
      >
        {title}
      </h3>

      {/* Floating Image */}
      <div className="absolute -top-20 right-6 transition-transform duration-300 ease-out group-hover:-translate-y-5">
        <Image
          src={img}
          alt={title}
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default ExperienceSection;
