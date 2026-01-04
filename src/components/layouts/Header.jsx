import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, Mail } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
  setIsMenuOpen(false);
}, [location.pathname]);


  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black shadow-md" : "bg-black/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-16 h-16flex items-center justify-center">
              <img src="https://res.cloudinary.com/dnbkvk78a/image/upload/v1767255895/aura_fitout_begjz3.png" alt="" srcset="" />
            </div>
            <div className="h-16 flex flex-col justify-between">
              <span className="mt-3 font-bold text-3xl md:text-4xl text-orange-600 leading-none tracking-widest">
                Aura FitOut 
              </span>
              <span className="text-sm md:text-md text-white leading-none">
                Technical Services L.L.C S.O.C
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  location.pathname === item.href
                    ? "text-orange-600"
                    : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+971547935732"
              className="flex items-center space-x-2 text-sm hover:text-orange-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+971 54 793 5732</span>
            </a>
            <Link
              to="/contact"
              className="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-500 transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:text-orange-600 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <nav className="px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === item.href
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-900 hover:bg-gray-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-gray-100">
              <a
                href="tel:+971547935732"
                className="flex items-center space-x-3 px-4 py-3 hover:text-orange-600 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+971 54 793 5732</span>
              </a>
              <Link
                to="/contact"
                className="block bg-orange-600 text-white px-4 py-3 rounded-lg font-medium text-center hover:bg-orange-600 transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
