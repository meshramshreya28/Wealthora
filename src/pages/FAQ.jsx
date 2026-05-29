import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function FAQ() {

  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: "What services does Wealthora provide?",
      a: "We provide wealth management, retirement planning, SIP investment, mutual funds, tax optimization, and personalized portfolio advisory services tailored to your financial goals."
    },
    {
      q: "Is Wealthora suitable for beginner investors?",
      a: "Absolutely. Our investment solutions are designed for both beginners and experienced investors. Our advisors will guide you every step of the way."
    },
    {
      q: "How can I start investing with Wealthora?",
      a: "Simply contact our advisors through the Contact page and we will schedule a free personalized consultation to understand your financial goals."
    },
    {
      q: "Do you provide tax-saving investments?",
      a: "Yes, we offer multiple tax-efficient financial strategies including ELSS mutual funds and other Section 80C investments that help reduce your tax liability."
    },
    {
      q: "What is the minimum investment amount?",
      a: "You can start your SIP investment with as little as ₹500 per month. Our Starter Plan begins at ₹5,000 for comprehensive advisory services."
    },
    {
      q: "How safe are my investments?",
      a: "We work with SEBI-registered instruments and follow strict risk management practices. Our advisors assess your risk profile before recommending any investment."
    },
    {
      q: "Can I track my portfolio performance?",
      a: "Yes, all clients receive regular portfolio reports and have access to a dedicated advisor for performance reviews and portfolio rebalancing."
    },
  ]

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      <section className="text-center px-8 py-24">
        <p className="text-emerald-400 mb-4">FAQ</p>
        <h1 className="text-6xl font-bold mb-6">Frequently Asked Questions</h1>
        <p className="text-gray-400 max-w-2xl mx-auto leading-8">
          Everything you need to know about Wealthora's investment and wealth management services.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-8 pb-24 space-y-4">

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="bg-white/5 rounded-2xl overflow-hidden"
          >

            <button
              className="w-full flex justify-between items-center p-7 text-left hover:bg-white/10 transition"
              onClick={() => toggle(index)}
            >
              <h2 className="text-xl font-semibold pr-4">{faq.q}</h2>
              <span className={`text-emerald-400 text-2xl font-bold shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-45" : ""}`}>
                +
              </span>
            </button>

            {openIndex === index && (
              <div className="px-7 pb-7">
                <p className="text-gray-400 leading-8 border-t border-white/10 pt-5">
                  {faq.a}
                </p>
              </div>
            )}

          </div>

        ))}

      </section>

      <section className="px-8 pb-24">
        <div className="bg-emerald-400 text-black rounded-3xl p-16 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Still Have Questions?</h1>
          <p className="mb-8 leading-7">Our advisors are ready to help you with personalized financial guidance.</p>
          <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Contact Us
          </button>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default FAQ