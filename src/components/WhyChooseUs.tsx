import { DollarSign, Users, Car, CreditCard, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Unbeatable Prices",
    description: "We offer the most competitive prices in Mombasa for quality vehicles, ensuring you get the best value for your money.",
  },
  {
    icon: Users,
    title: "Chosen by Thousands",
    description: "Thousands of happy customers choose us for their vehicles, and now we make it even easier with free pickups from SGR, airport, and bus stations in Mombasa.",
  },
  {
    icon: Car,
    title: "Extensive Brand Selection",
    description: "From Mercedes-Benz to Toyota, BMW to Porsche, we stock a diverse selection of premium brands to suit every taste.",
  },
];

const paymentFeatures = [
  { icon: CreditCard, label: "Cash Payment" },
  { icon: Car, label: "Trade-In Accepted" },
  { icon: Clock, label: "Hire Purchase" },
  { icon: Shield, label: "Comprehensive Insurance" },
];

export default function WhyChooseUs() {
  return (
    <>
      {/* Why Choose Us */}
      <section id="about" className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-2">
              Why Choose Us?
            </h2>
            <div className="w-20 h-1 bg-[#e63946] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 group"
              >
                <div className="w-20 h-20 bg-[#e63946]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#e63946] transition-colors duration-500">
                  <feature.icon className="w-10 h-10 text-[#e63946] group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Info Banner */}
      <section className="relative py-20 bg-[#1a1a2e] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, #d4a843 1px, transparent 1px), radial-gradient(circle at 75% 75%, #d4a843 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
              WE ACCEPT CASH, TRADE INS, BANK, SACCO FINANCE AND
              <br />
              <span className="text-[#d4a843]">HIRE PURCHASE PAYMENT PLAN</span>
            </h2>
            <div className="w-20 h-1 bg-[#e63946] mx-auto mb-8 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {paymentFeatures.map((item) => (
              <div
                key={item.label}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 group"
              >
                <item.icon className="w-10 h-10 text-[#d4a843] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white font-semibold text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="space-y-4 text-center">
              <div className="flex items-center justify-between text-white/80 text-sm border-b border-white/10 pb-3">
                <span>Minimum Deposit</span>
                <span className="font-bold text-[#d4a843]">40% of car value</span>
              </div>
              <div className="flex items-center justify-between text-white/80 text-sm border-b border-white/10 pb-3">
                <span>Monthly Installments</span>
                <span className="font-bold text-[#d4a843]">12, 15, 18, 24 or 36 months</span>
              </div>
              <div className="flex items-center justify-between text-white/80 text-sm border-b border-white/10 pb-3">
                <span>Includes</span>
                <span className="font-bold text-[#d4a843]">Tracker & Comprehensive Insurance</span>
              </div>
              <div className="flex items-center justify-between text-white/80 text-sm">
                <span>Warranty</span>
                <span className="font-bold text-[#d4a843]">2-Year Guarantee on Engine & Gearbox</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}