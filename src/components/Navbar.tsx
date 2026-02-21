import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Listings", href: "#listings" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f23]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/ashan-motors.png"
              alt="Ashan Motors"
              className="h-14 w-auto rounded-lg object-contain"
            />
            <div className="hidden sm:block">
              <span className="text-white font-bold text-lg leading-tight block">
                Ashan Motors
              </span>
              <span className="text-[#d4a843] text-xs font-medium">
                Verified Cars, Trusted Dealer
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-[#d4a843] font-semibold text-sm uppercase tracking-wider transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+254790991443"
              className="flex items-center gap-2 bg-[#e63946] hover:bg-[#c62d3a] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0f0f23]/98 backdrop-blur-md border-t border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/80 hover:text-[#d4a843] font-semibold text-base uppercase tracking-wider py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+254790991443"
              className="flex items-center justify-center gap-2 bg-[#e63946] hover:bg-[#c62d3a] text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors w-full mt-4"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}