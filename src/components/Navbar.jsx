import { useState } from "react"
import { Link } from "react-router-dom"

import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react"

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

    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#030712]/80 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="flex items-center justify-between py-5">

          {/* LOGO */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <div className="w-11 h-11 rounded-2xl bg-emerald-400 flex items-center justify-center text-black font-bold text-xl shadow-lg shadow-emerald-400/30">

              W

            </div>

            <div>

              <h1 className="text-2xl font-bold tracking-tight text-white">
                Wealthora
              </h1>

              <p className="text-[11px] text-emerald-400 -mt-1">
                Smart Investing
              </p>

            </div>

          </Link>

          {/* DESKTOP NAV */}

          <div className="hidden lg:flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-3 py-2 backdrop-blur-xl">

            {mainLinks.map((link) => (

              <Link
                key={link.to}
                to={link.to}
                className="relative px-5 py-2 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/5 transition duration-300"
              >

                {link.label}

              </Link>

            ))}

            {/* MORE DROPDOWN */}

            <div className="relative">

              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 px-5 py-2 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/5 transition duration-300"
              >

                More

                <ChevronDown
                  size={16}
                  className={`transition duration-300 ${moreOpen ? "rotate-180" : ""}`}
                />

              </button>

              {moreOpen && (

                <div className="absolute top-14 left-0 w-56 bg-[#0b1220]/95 border border-white/10 rounded-3xl p-3 backdrop-blur-2xl shadow-2xl">

                  {moreLinks.map((link) => (

                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMoreOpen(false)}
                      className="group flex items-center justify-between px-4 py-3 rounded-2xl text-gray-300 hover:bg-white/5 hover:text-emerald-400 transition"
                    >

                      {link.label}

                      <ArrowUpRight
                        size={16}
                        className="opacity-0 group-hover:opacity-100 transition"
                      />

                    </Link>

                  ))}

                </div>

              )}

            </div>

          </div>

          {/* RIGHT SECTION */}

          <div className="flex items-center gap-4">

            {/* CTA BUTTON */}

            <Link to="/contact">

              <button className="hidden md:flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-black px-6 py-3 rounded-full font-semibold transition duration-300 hover:scale-105 shadow-lg shadow-emerald-400/20">

                <Sparkles size={18} />

                Get Started

              </button>

            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >

              {menuOpen ? <X size={22} /> : <Menu size={22} />}

            </button>

          </div>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-screen border-t border-white/10" : "max-h-0"
        }`}
      >

        <div className="px-6 py-6 bg-[#030712]/95 backdrop-blur-2xl">

          <div className="flex flex-col gap-3">

            {[...mainLinks, ...moreLinks].map((link) => (

              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-5 py-4 rounded-2xl bg-white/[0.03] border border-white/5 text-gray-300 hover:text-emerald-400 hover:bg-white/5 transition duration-300"
              >

                {link.label}

                <ArrowUpRight size={18} />

              </Link>

            ))}

          </div>

          {/* MOBILE CTA */}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >

            <button className="w-full mt-6 bg-emerald-400 hover:bg-emerald-300 text-black py-4 rounded-2xl font-semibold transition duration-300">

              Get Started

            </button>

          </Link>

        </div>

      </div>

    </nav>
  )
}

export default Navbar