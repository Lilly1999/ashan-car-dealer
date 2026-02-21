import { useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

const heroSlides = [
  {
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/1e816052-5b19-487e-a5c1-005bdca9811c.png",
    title: "Quality Cars Happy Wallets",
    subtitle: "RELIABLE VEHICLES AT UNBEATABLE PRICES",
  },
  // {
  //   image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/c5b3811b-61df-4359-bb9d-efcd2734fb4a.png",
  //   title: "Premium Cars, Perfect Deals",
  //   subtitle: "DRIVE LUXURY, OWN IT TODAY",
  // },
    {
    image: "/assets/mombasa_city.jpg",
    title: "Premium Cars, Perfect Deals",
    subtitle: "DRIVE LUXURY, OWN IT TODAY",
  },
];

const carMakes = [
  "Mercedes-Benz", "Toyota", "BMW", "Audi", "Porsche", "Honda",
  "Land Rover", "Lexus", "Volkswagen", "Nissan",
];

const carModels: Record<string, string[]> = {
  "Mercedes-Benz": ["GLC", "GLE", "E-Class", "C-Class", "G-Class", "CLA", "AMG GT"],
  "Toyota": ["Land Cruiser", "Hilux", "Yaris", "Prado", "RAV4", "Camry"],
  "BMW": ["3 Series", "5 Series", "X3", "X5", "4 Series", "7 Series"],
  "Audi": ["A6", "A4", "Q5", "Q7", "A3", "RS6"],
  "Porsche": ["Cayenne", "Macan", "911", "Panamera", "Taycan"],
  "Honda": ["CR-V", "Civic", "Accord", "Fit", "HR-V"],
  "Land Rover": ["Range Rover", "Discovery", "Defender", "Evoque"],
  "Lexus": ["LX", "RX", "NX", "IS", "ES"],
  "Volkswagen": ["Golf", "Tiguan", "Passat", "Polo", "Touareg"],
  "Nissan": ["X-Trail", "Note", "Juke", "Patrol", "Navara"],
};

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedMake, setSelectedMake] = useState("");
  const [selectedModel, setSelectedModel] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    } else {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }
  };

  const availableModels = selectedMake ? carModels[selectedMake] || [] : [];

  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>
      ))}

      {/* Slide Navigation Arrows */}
      <button
        onClick={() => goToSlide("prev")}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => goToSlide("next")}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-[#e63946] w-8"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 pt-20">
        <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-2xl">
            {heroSlides[currentSlide].title}
          </h1>
          <p className="text-lg sm:text-xl text-[#d4a843] font-semibold tracking-widest uppercase">
            {heroSlides[currentSlide].subtitle}
          </p>
        </div>

        {/* Search Filter */}
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 border border-white/20 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          <p className="text-white/80 text-sm font-medium mb-4 text-center">
            Find Cars by Make & Model
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Make */}
            <div>
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1 block">
                Make
              </label>
              <select
                value={selectedMake}
                onChange={(e) => {
                  setSelectedMake(e.target.value);
                  setSelectedModel("");
                }}
                className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d4a843] transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#1a1a2e] text-white">Select Make</option>
                {carMakes.map((make) => (
                  <option key={make} value={make} className="bg-[#1a1a2e] text-white">
                    {make}
                  </option>
                ))}
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1 block">
                Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={!selectedMake}
                className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d4a843] transition-colors appearance-none cursor-pointer disabled:opacity-50"
              >
                <option value="" className="bg-[#1a1a2e] text-white">Select Model</option>
                {availableModels.map((model) => (
                  <option key={model} value={model} className="bg-[#1a1a2e] text-white">
                    {model}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1 block">
                Price Range
              </label>
              <select
                className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d4a843] transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#1a1a2e] text-white">Any Price</option>
                <option value="800k-2m" className="bg-[#1a1a2e] text-white">KES 800K - 2M</option>
                <option value="2m-3m" className="bg-[#1a1a2e] text-white">KES 2M - 3M</option>
                <option value="3m-5m" className="bg-[#1a1a2e] text-white">KES 3M - 5M</option>
                <option value="5m-10m" className="bg-[#1a1a2e] text-white">KES 5M - 10M</option>
                <option value="10m-20m" className="bg-[#1a1a2e] text-white">KES 10M - 20M</option>
                <option value="20m+" className="bg-[#1a1a2e] text-white">Above KES 20M</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button className="w-full bg-[#e63946] hover:bg-[#c62d3a] text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25">
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}