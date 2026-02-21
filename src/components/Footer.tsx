import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Listings", href: "#listings" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer id="contact" className="bg-[#0f0f23] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              {/* <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/981615/2026-02-21/0189819a-5b78-417f-b370-1fd075b8a5e6.png"
                alt="Ashan Motors"
                className="h-14 w-auto rounded-lg"
              /> */}
              <img
                src="/assets/ashan-motors.png"
                alt="Ashan Motors"
                className="h-14 w-auto rounded-lg"
              />
              <div>
                <span className="font-bold text-lg block">Ashan Motors</span>
                <span className="text-[#d4a843] text-xs">Verified Cars, Trusted Dealer</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The leading car showroom in Mombasa, quality vehicles, unbeatable prices, and payment options that suit you </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/your_moti_guy?igsh=Yjc3cnJoMHMzOXN3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/ashanmotorsmsa1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#e63946] -mb-2 rounded-full" />
            </h3>
            <ul className="space-y-3 mt-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#d4a843] text-sm transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#e63946] rounded-full" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="font-bold text-lg mb-6 relative">
              OFFICE
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#e63946] -mb-2 rounded-full" />
            </h3>
            <div className="space-y-4 mt-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e63946] shrink-0 mt-0.5" />
                <div className="text-white/60 text-sm leading-relaxed">
                  Mombasa CBD<br />
                  along Moi Avenue
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#e63946] shrink-0" />
                <a
                  href="tel:+254790991443"
                  className="text-white/60 hover:text-[#d4a843] text-sm transition-colors duration-300"
                >
                  +254 790 991 443
                </a>
              </div>
              {/* <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#e63946] shrink-0" />
                <a
                  href="mailto:jimnjoro16@gmail.com"
                  className="text-white/60 hover:text-[#d4a843] text-sm transition-colors duration-300"
                >
                jimnjoro16@gmail.com
                </a>
              </div> */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#e63946] shrink-0" />
                <a
                  href="https://mail.google.com/mail/?view=cm&to=jimnjoro16@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#d4a843] text-sm transition-colors duration-300"
                >
                  jimnjoro16@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#e63946] shrink-0 mt-0.5" />
                <div className="text-white/60 text-sm leading-relaxed">
                  Mon – Fri: 08:00AM – 06:00PM<br />
                  Saturday: 08:30AM – 01:30PM<br />
                  Sunday: Closed
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6 relative">
              KEEP IN TOUCH
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#e63946] -mb-2 rounded-full" />
            </h3>
            <p className="text-white/60 text-sm mb-6 mt-4">
              Get latest updates and offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#d4a843] transition-colors"
              />
              <button
                className="bg-[#e63946] hover:bg-[#c62d3a] text-white p-3 rounded-lg transition-colors duration-300 shrink-0"
                aria-label="Subscribe"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-white/40 text-sm">
            © {new Date().getFullYear()} Ashan Motors. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}