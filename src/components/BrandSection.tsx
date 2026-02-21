import { ChevronLeft, ChevronRight, Car, Truck } from "lucide-react";
import { useRef } from "react";

const brands = [
  { name: "Mercedes-Benz", logo: "/images/CarBrandLogos.jpg" },
  { name: "Toyota", logo: "/images/CarBrands.jpg" },
  { name: "BMW", logo: "/images/BMW.jpg" },
  { name: "Audi", logo: "/images/Audi.jpg" },
  { name: "Porsche", logo: "/images/Porsche.jpg" },
  { name: "Honda", logo: "/images/Honda.jpg" },
  { name: "Land Rover", logo: "/images/LandRover.jpg" },
  { name: "Lexus", logo: "/images/Lexus.jpg" },
];

const bodyTypes = [
  { name: "SUV", icon: "🚙" },
  { name: "Sedan", icon: "🚗" },
  { name: "Hatchback", icon: "🏎️" },
  { name: "MUV", icon: "🚐" },
  { name: "Pickup", icon: "🛻" },
  { name: "Van", icon: "🚌" },
];

const priceRanges = [
  { label: "800K - 2M", value: "800k-2m" },
  { label: "2M - 3M", value: "2m-3m" },
  { label: "3M - 5M", value: "3m-5m" },
  { label: "5M - 10M", value: "5m-10m" },
  { label: "10M - 20M", value: "10m-20m" },
  { label: "Above 20M", value: "20m+" },
];

export default function BrandSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 250;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Browse by Brand */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] text-center mb-2">
            FILTER BY MAKE / BRAND
          </h2>
          <div className="w-20 h-1 bg-[#e63946] mx-auto mb-8 rounded-full" />

          <div className="relative">
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:shadow-xl p-2 rounded-full text-[#1a1a2e] transition-all duration-300 -ml-2"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide px-8 py-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {brands.map((brand) => (
                <button
                  key={brand.name}
                  className="flex-shrink-0 flex flex-col items-center gap-3 bg-white rounded-2xl p-6 w-36 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group"
                >
                  <div className="w-16 h-16 flex items-center justify-center">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-2xl font-bold text-[#1a1a2e]">${brand.name.charAt(0)}</span>`;
                        }
                      }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                    {brand.name}
                  </span>
                </button>
              ))}
            </div>
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:shadow-xl p-2 rounded-full text-[#1a1a2e] transition-all duration-300 -mr-2"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Type & Price Range */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Body Type */}
          <div>
            <h3 className="text-xl font-bold text-[#1a1a2e] mb-6 flex items-center gap-2">
              <Car className="w-5 h-5 text-[#e63946]" />
              Browse by Body Type
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {bodyTypes.map((type) => (
                <button
                  key={type.name}
                  className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 group"
                >
                  <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform duration-300">
                    {type.icon}
                  </span>
                  <span className="text-sm font-semibold text-[#1a1a2e]">
                    {type.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-xl font-bold text-[#1a1a2e] mb-6 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#e63946]" />
              Browse by Price (KES)
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {priceRanges.map((range) => (
                <button
                  key={range.value}
                  className="bg-[#1a1a2e] rounded-xl p-4 text-center hover:bg-[#e63946] transition-all duration-300 group"
                >
                  <span className="text-white font-bold text-sm group-hover:scale-105 inline-block transition-transform duration-300">
                    {range.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}