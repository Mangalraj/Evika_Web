import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Careers", path: "/careers" },
  ];

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className="site-container mx-auto flex min-h-[66px] max-w-6xl items-center justify-between gap-4 rounded-full border border-white/15 bg-[#351653]/95 px-5 py-3 text-white shadow-[0_14px_44px_rgba(35,14,58,0.24)] backdrop-blur-xl sm:px-7"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex min-w-0 shrink-0 items-center"
          aria-label="Evika Innovations home"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src="/evika-logo-white.png"
            alt="Evika Innovations — Reality Revamped"
            className="h-auto w-[190px] max-w-[48vw] object-contain sm:w-[225px]"
            width="2420"
            height="354"
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                isActive(item.path)
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {item.name}

              {isActive(item.path) && (
                <motion.span
                  layoutId="evika-nav-indicator"
                  className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-[#E5D2FF] to-[#A978E8]"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </Link>
          ))}

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#4B2477] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#F4EEFC]"
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="site-container mx-auto mt-2 max-w-6xl overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#351653]/[0.97] p-3 text-white shadow-[0_14px_44px_rgba(35,14,58,0.24)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "bg-white/15 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#4B2477]"
              >
                Let's Talk <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
