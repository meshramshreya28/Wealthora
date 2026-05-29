import { Link } from "react-router-dom"
import {
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Users,
  BadgeDollarSign,
  ArrowRight,
} from "lucide-react"

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function About() {
  return (
    <div className="bg-[#030712] text-white overflow-hidden">

      <Navbar />

      {/* HERO SECTION */}

      <section className="relative px-6 md:px-12 py-28">

        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/20 blur-[140px] rounded-full" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles size={16} className="text-emerald-400" />
              <p className="text-sm text-emerald-400">
                Modern Wealth Advisory Platform
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">

              Building Smarter
              <span className="text-emerald-400"> Financial Futures</span>

            </h1>

            <p className="text-gray-400 text-lg leading-8 max-w-2xl mb-10">

              Wealthora helps investors grow and protect their wealth
              through personalized financial planning, mutual funds,
              retirement strategies, and data-driven investment advice.

            </p>

            <div className="flex flex-wrap gap-4">

              <Link to="/contact">
                <button className="bg-emerald-400 hover:bg-emerald-300 text-black font-semibold px-8 py-4 rounded-full transition duration-300 flex items-center gap-2">

                  Get Started
                  <ArrowRight size={18} />

                </button>
              </Link>

              <button className="border border-white/15 hover:bg-white/5 px-8 py-4 rounded-full transition">
                Learn More
              </button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-8 shadow-2xl">

              <div className="grid grid-cols-2 gap-6">

                <div className="bg-[#111827] rounded-3xl p-6">
                  <TrendingUp className="text-emerald-400 mb-4" size={36} />
                  <h2 className="text-3xl font-bold">
                    ₹120Cr+
                  </h2>
                  <p className="text-gray-400 mt-2">
                    Assets Managed
                  </p>
                </div>

                <div className="bg-[#111827] rounded-3xl p-6">
                  <Users className="text-emerald-400 mb-4" size={36} />
                  <h2 className="text-3xl font-bold">
                    10K+
                  </h2>
                  <p className="text-gray-400 mt-2">
                    Investors
                  </p>
                </div>

                <div className="bg-[#111827] rounded-3xl p-6">
                  <BadgeDollarSign className="text-emerald-400 mb-4" size={36} />
                  <h2 className="text-3xl font-bold">
                    15+
                  </h2>
                  <p className="text-gray-400 mt-2">
                    Years Experience
                  </p>
                </div>

                <div className="bg-[#111827] rounded-3xl p-6">
                  <ShieldCheck className="text-emerald-400 mb-4" size={36} />
                  <h2 className="text-3xl font-bold">
                    98%
                  </h2>
                  <p className="text-gray-400 mt-2">
                    Client Satisfaction
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* MISSION SECTION */}

      <section className="px-6 md:px-12 py-24">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          <div>

            <p className="text-emerald-400 mb-4 font-medium">
              OUR MISSION
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-8">

              Empowering People To
              Invest With Confidence

            </h1>

            <p className="text-gray-400 leading-8 mb-6">

              Our goal is to simplify investing and help individuals
              achieve long-term financial freedom through intelligent
              and transparent wealth strategies.

            </p>

            <p className="text-gray-400 leading-8">

              We combine financial expertise with modern technology
              to deliver personalized solutions tailored to every
              investor’s goals and lifestyle.

            </p>

          </div>

          {/* VALUES CARD */}

          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-xl">

            <h2 className="text-3xl font-bold mb-10">
              Core Values
            </h2>

            <div className="space-y-8">

              <div className="flex gap-5">

                <div className="bg-emerald-400/10 p-4 rounded-2xl h-fit">
                  <ShieldCheck className="text-emerald-400" />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Transparency
                  </h3>

                  <p className="text-gray-400 leading-7">
                    Clear investment strategies and honest financial guidance.
                  </p>
                </div>

              </div>

              <div className="flex gap-5">

                <div className="bg-emerald-400/10 p-4 rounded-2xl h-fit">
                  <Sparkles className="text-emerald-400" />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Innovation
                  </h3>

                  <p className="text-gray-400 leading-7">
                    Smart investment solutions powered by modern insights.
                  </p>
                </div>

              </div>

              <div className="flex gap-5">

                <div className="bg-emerald-400/10 p-4 rounded-2xl h-fit">
                  <Users className="text-emerald-400" />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Trust
                  </h3>

                  <p className="text-gray-400 leading-7">
                    Building long-term relationships through reliability and care.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="px-6 md:px-12 pb-28">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-emerald-400 to-green-300 text-black rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/20 blur-3xl rounded-full" />

          <div className="relative">

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">

              Secure Your Financial Future Today

            </h1>

            <p className="max-w-3xl mx-auto text-lg leading-8 mb-10">

              Partner with experienced financial advisors and build
              a personalized investment strategy aligned with your goals.

            </p>

            <Link to="/contact">

              <button className="bg-black hover:bg-[#111827] text-white px-8 py-4 rounded-full font-semibold transition duration-300 flex items-center gap-2 mx-auto">

                Start Investing
                <ArrowRight size={18} />

              </button>

            </Link>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default About