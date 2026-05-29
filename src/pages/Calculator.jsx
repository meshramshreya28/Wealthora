import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Calculator() {

  const [monthly, setMonthly] = useState(5000)
  const [years, setYears] = useState(10)
  const [rate, setRate] = useState(12)
  const [result, setResult] = useState(null)

  const calculate = () => {
    const n = years * 12
    const r = rate / 100 / 12
    const futureValue = monthly * (((Math.pow(1 + r, n) - 1) / r) * (1 + r))
    const totalInvested = monthly * n
    const wealthGained = futureValue - totalInvested

    setResult({
      futureValue: Math.round(futureValue),
      totalInvested: Math.round(totalInvested),
      wealthGained: Math.round(wealthGained),
    })
  }

  const fmt = (num) =>
    "₹ " + num.toLocaleString("en-IN")

  return (
    <div className="bg-[#07111f] text-white min-h-screen">

      <Navbar />

      <section className="text-center px-8 py-24">
        <p className="text-emerald-400 mb-4">Investment Calculator</p>
        <h1 className="text-6xl font-bold mb-4">SIP Return Calculator</h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Estimate how your monthly SIP investment grows over time with compound returns.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-8 pb-24">

        <div className="bg-white/5 rounded-3xl p-10 space-y-8">

          {/* Monthly Amount */}
          <div>
            <div className="flex justify-between mb-3">
              <label className="font-semibold">Monthly Investment</label>
              <span className="text-emerald-400 font-bold text-lg">₹ {monthly.toLocaleString("en-IN")}</span>
            </div>
            <input
              type="range"
              min="500"
              max="100000"
              step="500"
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>₹500</span><span>₹1,00,000</span>
            </div>
          </div>

          {/* Years */}
          <div>
            <div className="flex justify-between mb-3">
              <label className="font-semibold">Investment Period</label>
              <span className="text-emerald-400 font-bold text-lg">{years} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>1 yr</span><span>40 yrs</span>
            </div>
          </div>

          {/* Expected Return Rate */}
          <div>
            <div className="flex justify-between mb-3">
              <label className="font-semibold">Expected Annual Return</label>
              <span className="text-emerald-400 font-bold text-lg">{rate}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>1%</span><span>30%</span>
            </div>
          </div>

          <button
            onClick={calculate}
            className="w-full bg-emerald-400 text-black py-4 rounded-full font-semibold text-lg hover:scale-105 transition"
          >
            Calculate Returns
          </button>

          {result && (
            <div className="grid md:grid-cols-3 gap-6 pt-4">

              <div className="bg-[#0b1728] rounded-2xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-3">Total Invested</p>
                <h2 className="text-2xl font-bold text-white">{fmt(result.totalInvested)}</h2>
              </div>

              <div className="bg-[#0b1728] rounded-2xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-3">Wealth Gained</p>
                <h2 className="text-2xl font-bold text-emerald-400">{fmt(result.wealthGained)}</h2>
              </div>

              <div className="bg-emerald-400 rounded-2xl p-6 text-center">
                <p className="text-black text-sm mb-3 font-semibold">Future Value</p>
                <h2 className="text-2xl font-bold text-black">{fmt(result.futureValue)}</h2>
              </div>

            </div>
          )}

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default Calculator