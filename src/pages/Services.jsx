import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Services() {

  const services = [
    {
      title: "Mutual Funds",
      desc: "Diversified investment opportunities for long-term wealth creation."
    },
    {
      title: "Retirement Planning",
      desc: "Secure your future with customized retirement investment strategies."
    },
    {
      title: "Tax Planning",
      desc: "Optimize your finances with efficient tax-saving solutions."
    },
    {
      title: "Portfolio Management",
      desc: "Professional management designed to maximize investment growth."
    },
    {
      title: "Insurance Planning",
      desc: "Protect your family and assets with strategic insurance solutions."
    },
    {
      title: "SIP Investment",
      desc: "Build wealth consistently through disciplined monthly investing."
    },
  ]

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      {/* HERO */}

      <section className="text-center px-8 py-24">

        <p className="text-emerald-400 mb-4">
          Financial Services
        </p>

        <h1 className="text-6xl font-bold mb-8">
          Smart Financial Solutions For Every Investor
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">

          Wealthora provides personalized financial services
          designed to help individuals achieve long-term
          financial growth and stability.

        </p>

      </section>

      {/* SERVICES GRID */}

      <section className="grid md:grid-cols-3 gap-8 px-8 py-20">

        {services.map((service, index) => (

          <div
            key={index}
            className="bg-white/5 p-8 rounded-3xl hover:-translate-y-2 transition duration-300"
          >

            <h2 className="text-2xl font-bold mb-5">
              {service.title}
            </h2>

            <p className="text-gray-400 leading-8">
              {service.desc}
            </p>

          </div>

        ))}

      </section>

      {/* PROCESS */}

      <section className="px-8 py-20">

        <h1 className="text-5xl font-bold text-center mb-16">
          How It Works
        </h1>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-white/5 rounded-3xl p-8 text-center">
            <h1 className="text-5xl font-bold text-emerald-400 mb-5">01</h1>
            <h2 className="text-2xl font-bold mb-4">Consultation</h2>
            <p className="text-gray-400">Understand your financial goals and requirements.</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center">
            <h1 className="text-5xl font-bold text-emerald-400 mb-5">02</h1>
            <h2 className="text-2xl font-bold mb-4">Planning</h2>
            <p className="text-gray-400">Create customized investment strategies.</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center">
            <h1 className="text-5xl font-bold text-emerald-400 mb-5">03</h1>
            <h2 className="text-2xl font-bold mb-4">Investment</h2>
            <p className="text-gray-400">Execute secure and optimized investment plans.</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 text-center">
            <h1 className="text-5xl font-bold text-emerald-400 mb-5">04</h1>
            <h2 className="text-2xl font-bold mb-4">Growth</h2>
            <p className="text-gray-400">Monitor and grow your wealth consistently.</p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="px-8 py-20">

        <div className="bg-emerald-400 text-black rounded-3xl p-16 text-center">

          <h1 className="text-5xl font-bold mb-6">
            Let's Build Your Wealth Together
          </h1>

          <p className="max-w-2xl mx-auto leading-8 mb-8">
            Start your financial journey with expert advisors
            and personalized investment guidance.
          </p>

          <Link to="/contact">
            <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Book Consultation
            </button>
          </Link>

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default Services