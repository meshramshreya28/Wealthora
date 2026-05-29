import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Solutions() {

  const plans = [
    {
      title: "Starter Plan",
      price: "₹5,000",
      desc: "Perfect for beginner investors starting their financial journey.",
      features: [
        "Mutual Fund Guidance",
        "Basic Portfolio Setup",
        "Risk Assessment",
        "Monthly Reports"
      ]
    },
    {
      title: "Growth Plan",
      price: "₹15,000",
      desc: "Advanced investment strategies for growing wealth efficiently.",
      features: [
        "Wealth Advisory",
        "Tax Optimization",
        "Retirement Planning",
        "Dedicated Advisor"
      ]
    },
    {
      title: "Premium Plan",
      price: "₹30,000",
      desc: "Exclusive financial management for high-value investors.",
      features: [
        "Complete Portfolio Management",
        "Priority Consultation",
        "Insurance Planning",
        "Custom Investment Strategies"
      ]
    },
  ]

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      {/* HERO */}

      <section className="text-center px-8 py-24">

        <p className="text-emerald-400 mb-4">
          Investment Solutions
        </p>

        <h1 className="text-6xl font-bold mb-8">
          Investment Plans Designed For Every Goal
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">
          Whether you are just starting or managing high-value
          investments, Wealthora offers customized financial
          solutions built around your future goals.
        </p>

      </section>

      {/* PLANS */}

      <section className="grid md:grid-cols-3 gap-8 px-8 py-20">

        {plans.map((plan, index) => (

          <div
            key={index}
            className="bg-white/5 rounded-3xl p-10 hover:-translate-y-2 transition duration-300"
          >

            <h2 className="text-3xl font-bold mb-4">
              {plan.title}
            </h2>

            <h1 className="text-5xl font-bold text-emerald-400 mb-6">
              {plan.price}
            </h1>

            <p className="text-gray-400 leading-8 mb-8">
              {plan.desc}
            </p>

            <div className="space-y-4">

              {plan.features.map((feature, i) => (

                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                  <p>{feature}</p>
                </div>

              ))}

            </div>

            <Link to="/contact">
              <button className="w-full bg-emerald-400 text-black mt-10 py-4 rounded-full font-semibold hover:scale-105 transition">
                Choose Plan
              </button>
            </Link>

          </div>

        ))}

      </section>

      {/* WHY INVEST */}

      <section className="px-8 py-20">

        <h1 className="text-5xl font-bold text-center mb-16">
          Why Invest With Wealthora
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-5">Personalized Planning</h2>
            <p className="text-gray-400 leading-8">
              Customized strategies aligned with your financial goals and investment preferences.
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-5">Secure Investments</h2>
            <p className="text-gray-400 leading-8">
              Trusted investment methods focused on long-term growth and stability.
            </p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-5">Expert Advisors</h2>
            <p className="text-gray-400 leading-8">
              Work with experienced financial professionals dedicated to your success.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="px-8 py-20">

        <div className="bg-emerald-400 text-black rounded-3xl p-16 text-center">

          <h1 className="text-5xl font-bold mb-6">
            Build Wealth With Confidence
          </h1>

          <p className="max-w-2xl mx-auto leading-8 mb-8">
            Start investing smarter with expert financial guidance and tailored investment strategies.
          </p>

          <Link to="/contact">
            <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Start Investing
            </button>
          </Link>

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default Solutions