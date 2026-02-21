import { useState } from "react";
import { Fuel, Gauge, Settings2, ChevronRight } from "lucide-react";

interface CarListing {
  id: number;
  name: string;
  price: string;
  mileage: string;
  fuel: string;
  transmission: string;
  image: string;
  featured: boolean;
}

const newArrivals: CarListing[] = [
  {
    id: 1,
    name: "MERCEDES-BENZ GLC 220d 4MATIC COUPE",
    price: "6.7M",
    mileage: "51,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/c5b3811b-61df-4359-bb9d-efcd2734fb4a.png",
    featured: true,
  },
  {
    id: 2,
    name: "AUDI A6 S-LINE TFSI QUATTRO",
    price: "4.3M",
    mileage: "68,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/fb5a891b-6c15-464e-8f43-284063cb53a5.png",
    featured: true,
  },
  {
    id: 3,
    name: "2024 LEXUS LX 500d",
    price: "34M",
    mileage: "1,954 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/0900a58f-1ffc-4bb9-bb2c-d6824a598c6d.png",
    featured: true,
  },
  {
    id: 4,
    name: "2024 RANGE ROVER SPORT SV",
    price: "40M",
    mileage: "1,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/1e816052-5b19-487e-a5c1-005bdca9811c.png",
    featured: true,
  },
  {
    id: 5,
    name: "2019 MERCEDES BENZ E 250",
    price: "5.8M",
    mileage: "39,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/c5b3811b-61df-4359-bb9d-efcd2734fb4a.png",
    featured: true,
  },
  {
    id: 6,
    name: "2018 MERCEDES-BENZ GLE 350d 4MATIC COUPE",
    price: "9.4M",
    mileage: "28,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/fb5a891b-6c15-464e-8f43-284063cb53a5.png",
    featured: true,
  },
];

const foreignUsed: CarListing[] = [
  {
    id: 7,
    name: "LAND CRUISER PRADO TZ.G",
    price: "9.4M",
    mileage: "85,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/0900a58f-1ffc-4bb9-bb2c-d6824a598c6d.png",
    featured: false,
  },
  {
    id: 8,
    name: "BMW 420i",
    price: "4.8M",
    mileage: "67,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/fb5a891b-6c15-464e-8f43-284063cb53a5.png",
    featured: false,
  },
  {
    id: 9,
    name: "VOLKSWAGEN GOLF TSI Blue Motion",
    price: "2.1M",
    mileage: "92,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/c5b3811b-61df-4359-bb9d-efcd2734fb4a.png",
    featured: false,
  },
  {
    id: 10,
    name: "MERCEDES BENZ E250 AMG Trim",
    price: "6.2M",
    mileage: "65,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/1e816052-5b19-487e-a5c1-005bdca9811c.png",
    featured: false,
  },
  {
    id: 11,
    name: "MERCEDES BENZ GLA 250 4MATIC",
    price: "4.1M",
    mileage: "25,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/fb5a891b-6c15-464e-8f43-284063cb53a5.png",
    featured: false,
  },
  {
    id: 12,
    name: "MERCEDES BENZ GLC 250 4MATIC Coupe",
    price: "7M",
    mileage: "72,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/0900a58f-1ffc-4bb9-bb2c-d6824a598c6d.png",
    featured: false,
  },
];

const tabs = [
  { label: "NEW ARRIVALS!!!", data: newArrivals },
  { label: "Foreign Used", data: foreignUsed },
  { label: "Locally Used", data: newArrivals.slice(0, 4) },
  { label: "On Shipment", data: foreignUsed.slice(0, 3) },
];

function CarCard({ car }: { car: CarListing }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:-translate-y-2">
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {car.featured && (
          <span className="absolute top-3 left-3 bg-[#e63946] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Featured
          </span>
        )}
        <div className="absolute bottom-3 right-3 bg-[#1a1a2e]/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg">
          <span className="text-xs text-[#d4a843]">KES.</span>
          <span className="font-bold text-lg ml-1">{car.price}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-bold text-[#1a1a2e] text-sm leading-tight mb-4 line-clamp-2 group-hover:text-[#e63946] transition-colors duration-300">
          {car.name}
        </h3>
        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-[#e63946]" />
            <span>{car.mileage}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-[#e63946]" />
            <span>{car.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings2 className="w-3.5 h-3.5 text-[#e63946]" />
            <span>{car.transmission}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedListings() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="listings" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-2">
            Featured Listings
          </h2>
          <div className="w-20 h-1 bg-[#e63946] mx-auto rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab, index) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === index
                  ? "bg-[#e63946] text-white shadow-lg shadow-red-500/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tabs[activeTab].data.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {/* Show All */}
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 bg-[#1a1a2e] hover:bg-[#16213e] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg group">
            Show All Vehicles
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}