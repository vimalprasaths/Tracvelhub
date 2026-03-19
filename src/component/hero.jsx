import {
  MapPin,
  Mail,
  Clock,
  Search,
  Briefcase,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "PAGES", to: "/pages" },
  { label: "TOURS", to: "/tours" },
  { label: "DESTINATION", to: "/destination" },
  { label: "NEWS", to: "/news" },
  { label: "CONTACT", to: "/contact" },
];

export default function Hero() {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50
        transition-transform duration-300 ease-in-out
        ${showHeader ? "translate-y-0" : "-translate-y-full"}`}
    >
      {/* Top info bar — hidden on mobile */}
      <div className="hidden lg:block w-full bg-neutral-800 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4 lg:gap-8 flex-wrap">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <MapPin size={16} />
              <span className="truncate">6391 Elgin St. Celina, Delaware 10299</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <Mail size={16} />
              <span className="truncate">exam126@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Clock size={16} />
            <span className="truncate">Opening Hour 9:00am - 10:00pm</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="w-full bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="h-14 sm:h-16 lg:h-20 flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3 bg-emerald-500 text-white px-3 sm:px-6 h-10 sm:h-11 lg:h-full rounded-lg sm:rounded-xl lg:rounded-2xl">
              <Briefcase size={20} className="sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
              <span className="text-sm sm:text-base lg:text-xl font-[Roboto]">TravHub</span>
            </div>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center font-[Roboto] gap-8 text-sm font-medium">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="hover:text-emerald-500 transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop right actions */}
            <div className="hidden lg:flex items-center gap-6">
              <Search size={18} className="text-gray-700 cursor-pointer" />
              <button className="bg-emerald-500 text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-600 transition text-base whitespace-nowrap">
                Start Booking
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md text-gray-700"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile dropdown menu */}
          {mobileOpen && (
            <nav className="lg:hidden pb-4 border-t border-gray-100 pt-4 flex flex-col gap-2 text-center">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-2 py-2 rounded-md hover:bg-gray-100 font-medium text-sm"
                >
                  {item.label}
                </Link>
              ))}
              <button className="mt-3 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium w-full">
                Start Booking
              </button>
            </nav>
          )}

        </div>
      </div>
    </header>
  );
}