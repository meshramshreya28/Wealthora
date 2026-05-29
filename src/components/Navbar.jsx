import { useState } from "react"
import { Link } from "react-router-dom"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  const mainLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/solutions", label: "Solutions" },
    { to: "/contact", label: "Contact" },
  ]

  const moreLinks = [
    { to: "/blog", label: "Blog" },
    { to: "/calculator", label: "Calculator" },
    { to: "/faq", label: "FAQ" },
    { to: "/testimonials", label: "Testimonials" },
  ]

  return (
    <nav className="sticky top-0 bg-[#07111f]/90 backdrop-blur-md border-b border-white/10 z-50">

      <div className="flex justify-between items-center px-6 md:px-10 py-5">

        {/* LOGO */}
        <Link to="/">
          <h1 className="text-2xl font-bold text-emerald-400">Wealthora</h1>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex gap-6 text-sm items-center">

          {mainLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="hover:text-emerald-400 transition"
            >
              {link.label}
            </Link>
          ))}

          {/* MORE DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 hover:text-emerald-400 transition"
            >
              More
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {moreOpen && (
              <div className="absolute top-8 left-0 bg-[#0b1728] border border-white/10 rounded-2xl py-3 w-44 shadow-xl">
                {moreLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block px-5 py-2.5 text-gray-300 hover:text-emerald-400 hover:bg-white/5 transition"
                    onClick={() => setMoreOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* DESKTOP BUTTON */}
        <Link to="/contact">
          <button className="hidden md:block bg-emerald-400 text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>
        </Link>

        {/* HAMBURGER BUTTON */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col px-6 pb-6 gap-4 border-t border-white/10 pt-4">
          {[...mainLinks, ...moreLinks].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-gray-300 hover:text-emerald-400 transition text-lg"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            <button className="w-full bg-emerald-400 text-black py-3 rounded-full font-semibold mt-2">
              Get Started
            </button>
          </Link>
        </div>
      )}

    </nav>
  )
}

export default Navbar