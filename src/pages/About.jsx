import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function About() {
  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      {/* HERO */}

      <section className="px-8 py-24 text-center">

        <p className="text-emerald-400 mb-4">
          About Wealthora
        </p>

        <h1 className="text-6xl font-bold mb-8">
          Helping Investors Build Long-Term Wealth
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">

          Wealthora is a modern financial advisory platform focused
          on wealth management, retirement planning, mutual funds,
          and personalized investment strategies.

        </p>

      </section>

      {/* STORY */}

      <section className="grid md:grid-cols-2 gap-10 px-8 py-20 items-center">

        <div>

          <h1 className="text-5xl font-bold mb-8">
            Our Mission
          </h1>

          <p className="text-gray-400 leading-8 mb-6">

            Our mission is to empower individuals with smart
            financial strategies that create sustainable wealth
            and financial security.

          </p>

          <p className="text-gray-400 leading-8">

            We believe investing should be transparent, accessible,
            and personalized for every client.

          </p>

        </div>

        <div className="bg-white/5 rounded-3xl p-10">

          <h2 className="text-3xl font-bold mb-8">
            Core Values
          </h2>

          <div className="space-y-6">

            <div>
              <h3 className="text-xl font-semibold text-emerald-400">
                Transparency
              </h3>

              <p className="text-gray-400 mt-2">
                Honest financial guidance and investment clarity.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-emerald-400">
                Innovation
              </h3>

              <p className="text-gray-400 mt-2">
                Modern investment solutions powered by insights.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-emerald-400">
                Trust
              </h3>

              <p className="text-gray-400 mt-2">
                Long-term client relationships built on credibility.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="grid md:grid-cols-4 gap-6 px-8 py-20">

        <div className="bg-white/5 rounded-3xl p-8 text-center">
          <h1 className="text-4xl font-bold text-emerald-400">
            10K+
          </h1>

          <p className="text-gray-400 mt-3">
            Investors
          </p>
        </div>

        <div className="bg-white/5 rounded-3xl p-8 text-center">
          <h1 className="text-4xl font-bold text-emerald-400">
            15+
          </h1>

          <p className="text-gray-400 mt-3">
            Years Experience
          </p>
        </div>

        <div className="bg-white/5 rounded-3xl p-8 text-center">
          <h1 className="text-4xl font-bold text-emerald-400">
            ₹120Cr+
          </h1>

          <p className="text-gray-400 mt-3">
            Assets Managed
          </p>
        </div>

        <div className="bg-white/5 rounded-3xl p-8 text-center">
          <h1 className="text-4xl font-bold text-emerald-400">
            98%
          </h1>

          <p className="text-gray-400 mt-3">
            Client Satisfaction
          </p>
        </div>

      </section>

      {/* CTA */}

      <section className="px-8 py-20">

        <div className="bg-emerald-400 text-black rounded-3xl p-16 text-center">

          <h1 className="text-5xl font-bold mb-6">
            Secure Your Financial Future
          </h1>

          <p className="max-w-2xl mx-auto leading-8 mb-8">

            Work with experienced advisors and build a strategy
            designed around your financial goals.

          </p>

          <Link to="/contact">
            <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Get Started
            </button>
          </Link>

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default About