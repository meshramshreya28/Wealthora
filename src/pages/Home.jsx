import { useEffect, useRef, useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ServiceCard from "../components/ServiceCard"
import { ShieldCheck, Wallet, BarChart3, Landmark, TrendingUp, Users, Star, ArrowRight, CheckCircle2 } from "lucide-react"
import { Link } from "react-router-dom"

// Animated counter hook
function useCountUp(target, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!startOnView) { setStarted(true); return }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [startOnView])

  useEffect(() => {
    if (!started) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return [count, ref]
}

function StatCard({ value, suffix, label, prefix = "" }) {
  const numericTarget = parseInt(value.replace(/\D/g, "")) || 0
  const [count, ref] = useCountUp(numericTarget)
  return (
    <div ref={ref} className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center hover:border-emerald-400/40 hover:bg-white/8 transition-all duration-300">
      <h2 className="text-4xl font-bold text-emerald-400">
        {prefix}{count}{suffix}
      </h2>
      <p className="text-gray-400 mt-3 text-sm tracking-wide">{label}</p>
    </div>
  )
}

function TestimonialCard({ quote, name, location, rating = 5 }) {
  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-emerald-400/30 hover:bg-white/8 transition-all duration-300 flex flex-col">
      <div className="flex gap-1 mb-5">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="text-emerald-400 fill-emerald-400" />
        ))}
      </div>
      <p className="text-gray-300 leading-8 flex-1">"{quote}"</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold text-sm">
          {name.split(" ").map(n => n[0]).join("")}
        </div>
        <div>
          <h3 className="font-bold text-white text-sm">{name}</h3>
          <p className="text-gray-500 text-xs">{location}</p>
        </div>
      </div>
    </div>
  )
}

// Mini dashboard SVG for hero
function HeroDashboard() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 bg-emerald-400/10 blur-3xl rounded-full" />
      <div className="relative bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-gray-400 text-xs">Portfolio Value</p>
            <h2 className="text-3xl font-bold text-white">₹24,85,000</h2>
          </div>
          <span className="bg-emerald-400/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-400/30">
            +18.4% ↑
          </span>
        </div>
        {/* Chart bars */}
        <div className="flex items-end gap-2 h-24 mb-6">
          {[40, 55, 45, 70, 60, 85, 75, 95, 80, 100, 88, 98].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md transition-all duration-500"
              style={{
                height: `${h}%`,
                background: i === 11
                  ? "rgb(52 211 153)"
                  : i >= 8
                  ? "rgba(52,211,153,0.5)"
                  : "rgba(52,211,153,0.2)",
              }}
            />
          ))}
        </div>
        {/* Mini stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Mutual Funds", val: "₹9.2L", color: "text-emerald-400" },
            { label: "SIP Monthly", val: "₹15,000", color: "text-blue-400" },
            { label: "Returns", val: "+22%", color: "text-green-400" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 rounded-2xl p-3 text-center">
              <p className={`font-bold text-sm ${s.color}`}>{s.val}</p>
              <p className="text-gray-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Floating badge */}
      <div className="absolute -top-4 -right-4 bg-emerald-400 text-black text-xs font-bold px-4 py-2 rounded-full shadow-lg">
        SEBI Registered ✓
      </div>
      {/* Floating notification */}
      <div className="absolute -bottom-4 -left-4 bg-[#0d1f30] border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
        <div className="w-8 h-8 bg-emerald-400/20 rounded-full flex items-center justify-center">
          <TrendingUp size={14} className="text-emerald-400" />
        </div>
        <div>
          <p className="text-white text-xs font-semibold">SIP Returns</p>
          <p className="text-emerald-400 text-xs">+₹1,24,000 this year</p>
        </div>
      </div>
    </div>
  )
}

function Home() {
  return (
    <div className="bg-[#07111f] text-white overflow-x-hidden">

      <Navbar />

      {/* HERO */}
      <section className="min-h-screen grid md:grid-cols-2 gap-12 items-center px-8 md:px-16 pt-24 pb-16">
        <div>
          <span className="inline-flex items-center gap-2 text-emerald-400 mb-6 tracking-widest text-xs uppercase bg-emerald-400/10 border border-emerald-400/20 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Trusted Financial Growth Platform
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Smart Wealth Management{" "}
            <span className="text-emerald-400">For Modern</span>{" "}
            Investors
          </h1>
          <p className="text-gray-400 text-lg leading-8 mb-10 max-w-xl">
            Build long-term financial success through personalized investment planning,
            mutual funds, retirement strategies, and wealth advisory services.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/contact">
              <button className="bg-emerald-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(52,211,153,0.4)] transition-all duration-300 flex items-center gap-2">
                Get Started <ArrowRight size={16} />
              </button>
            </Link>
            <Link to="/services">
              <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300">
                Our Services
              </button>
            </Link>
          </div>
          {/* Trust row */}
          <div className="flex items-center gap-6 mt-10 flex-wrap">
            {["SEBI Registered", "ISO Certified", "10K+ Clients"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-gray-400 text-sm">
                <CheckCircle2 size={14} className="text-emerald-400" />
                {t}
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:flex justify-center">
          <HeroDashboard />
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8 md:px-16 py-20">
        <StatCard value="10000" suffix="+" label="Happy Investors" />
        <StatCard value="120" prefix="₹" suffix="Cr+" label="Assets Managed" />
        <StatCard value="15" suffix="+" label="Years Experience" />
        <StatCard value="98" suffix="%" label="Client Satisfaction" />
      </section>

      {/* ABOUT OVERVIEW */}
      <section className="grid md:grid-cols-2 gap-12 px-8 md:px-16 py-20 items-center">
        <div>
          <p className="text-emerald-400 mb-4 uppercase tracking-widest text-xs">About Wealthora</p>
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            We Help You Build Lasting Financial Freedom
          </h2>
          <p className="text-gray-400 leading-8 mb-6">
            Wealthora is a modern financial advisory platform founded with a mission to make
            wealth management accessible, transparent, and personalized for every investor.
          </p>
          <p className="text-gray-400 leading-8 mb-8">
            From mutual funds to retirement planning, our experienced advisors craft
            strategies aligned with your unique financial goals.
          </p>
          <Link to="/about">
            <button className="bg-emerald-400 text-black px-7 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(52,211,153,0.4)] transition-all duration-300">
              Learn More
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-emerald-400 text-black p-8 rounded-3xl hover:scale-105 transition-transform duration-300">
            <TrendingUp size={36} />
            <h3 className="text-xl font-bold mt-4 mb-2">Growth Focused</h3>
            <p className="text-sm leading-6">Strategies built for consistent long-term returns.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-emerald-400/30 hover:bg-white/8 transition-all duration-300">
            <Users size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Client First</h3>
            <p className="text-sm leading-6 text-gray-400">Your goals are the center of every decision.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-emerald-400/30 hover:bg-white/8 transition-all duration-300">
            <ShieldCheck size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Secure & Trusted</h3>
            <p className="text-sm leading-6 text-gray-400">SEBI-compliant and transparent practices.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-emerald-400/30 hover:bg-white/8 transition-all duration-300">
            <Landmark size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Expert Advisors</h3>
            <p className="text-sm leading-6 text-gray-400">15+ years of proven financial expertise.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-8 md:px-16 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-xs">What We Offer</p>
        <h2 className="text-5xl font-bold text-center mb-16">Financial Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard icon={<Wallet size={40} />} title="Mutual Funds" description="Smart diversified investment opportunities designed for stable long-term growth." />
          <ServiceCard icon={<BarChart3 size={40} />} title="Wealth Advisory" description="Personalized investment strategies aligned with your unique financial goals." />
          <ServiceCard icon={<ShieldCheck size={40} />} title="Retirement Planning" description="Secure your future with strategic retirement and long-term savings solutions." />
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <button className="border border-emerald-400 text-emerald-400 px-8 py-4 rounded-full font-semibold hover:bg-emerald-400 hover:text-black transition-all duration-300">
              View All Services
            </button>
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-8 md:px-16 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-xs">Why Us</p>
        <h2 className="text-5xl font-bold text-center mb-16">Why Choose Wealthora</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-emerald-400 text-black p-10 rounded-3xl hover:scale-[1.02] transition-transform duration-300">
            <Landmark size={45} />
            <h3 className="text-3xl font-bold mt-5 mb-4">Trusted Financial Experts</h3>
            <p className="leading-8">
              Our experienced advisors help clients build sustainable wealth with
              confidence, transparency, and a proven track record.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:border-emerald-400/30 transition-all duration-300">
            <h3 className="text-3xl font-bold mb-5">Personalized Strategies</h3>
            <p className="text-gray-400 leading-8">
              Every investor has different goals. We craft customized investment solutions
              tailored to your financial journey, risk appetite, and timeline.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-8 md:px-16 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-xs">Our Process</p>
        <h2 className="text-5xl font-bold text-center mb-16">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-0 relative">
          {[
            { step: "01", title: "Consultation", desc: "We understand your financial goals and investment preferences." },
            { step: "02", title: "Planning", desc: "We design a customized investment strategy just for you." },
            { step: "03", title: "Investment", desc: "We execute your plan with secure, proven instruments." },
            { step: "04", title: "Growth", desc: "We monitor and optimize your portfolio for consistent growth." },
          ].map((item, idx) => (
            <div key={item.step} className="relative flex flex-col items-center text-center px-4">
              {/* Connector line */}
              {idx < 3 && (
                <div className="hidden md:block absolute top-10 left-1/2 w-full h-px bg-gradient-to-r from-emerald-400/60 to-emerald-400/10 z-0" />
              )}
              {/* Step circle */}
              <div className="relative z-10 w-20 h-20 rounded-full bg-emerald-400/10 border-2 border-emerald-400/40 flex items-center justify-center mb-6 hover:bg-emerald-400 hover:border-emerald-400 hover:text-black transition-all duration-300 group">
                <span className="text-2xl font-bold text-emerald-400 group-hover:text-black transition-colors duration-300">{item.step}</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-emerald-400/30 transition-all duration-300 w-full">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-7 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INVESTMENT SOLUTIONS */}
      <section className="px-8 md:px-16 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-xs">Investment Solutions</p>
        <h2 className="text-5xl font-bold text-center mb-4">Plans For Every Investor</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">Choose the plan that fits your financial goals and start your wealth journey today.</p>
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {[
            {
              title: "Starter Plan",
              price: "₹5,000",
              desc: "Perfect for beginners starting their investment journey.",
              features: ["SIP from ₹500/month", "Basic mutual funds", "Email support", "Monthly reports"],
              highlight: false,
            },
            {
              title: "Growth Plan",
              price: "₹15,000",
              desc: "Advanced strategies for building serious wealth.",
              features: ["All Starter features", "Dedicated advisor", "Tax optimization", "Priority support"],
              highlight: true,
              badge: "Most Popular",
            },
            {
              title: "Premium Plan",
              price: "₹30,000",
              desc: "Exclusive management for high-value investors.",
              features: ["All Growth features", "Portfolio rebalancing", "Estate planning", "24/7 support"],
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.title}
              className={`rounded-3xl p-8 flex flex-col relative hover:-translate-y-2 transition-all duration-300 ${
                plan.highlight
                  ? "bg-emerald-400 text-black shadow-[0_0_50px_rgba(52,211,153,0.3)]"
                  : "bg-white/5 border border-white/10 hover:border-emerald-400/30"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-emerald-400 text-xs font-bold px-4 py-1.5 rounded-full border border-emerald-400/40">
                  {plan.badge}
                </span>
              )}
              <h3 className={`text-2xl font-bold mb-3 ${plan.highlight ? "text-black" : "text-white"}`}>{plan.title}</h3>
              <p className={`text-4xl font-bold mb-2 ${plan.highlight ? "text-black" : "text-emerald-400"}`}>{plan.price}</p>
              <p className={`text-sm leading-7 mb-6 ${plan.highlight ? "text-black/70" : "text-gray-400"}`}>{plan.desc}</p>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-3 text-sm ${plan.highlight ? "text-black" : "text-gray-300"}`}>
                    <CheckCircle2 size={16} className={plan.highlight ? "text-black" : "text-emerald-400"} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/solutions">
                <button
                  className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                    plan.highlight
                      ? "bg-black text-white hover:bg-black/80"
                      : "border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black"
                  }`}
                >
                  Choose Plan
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-8 md:px-16 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-xs">Client Reviews</p>
        <h2 className="text-5xl font-bold text-center mb-4">What Clients Say</h2>
        <div className="flex justify-center gap-1 mb-16">
          {[1,2,3,4,5].map(i => <Star key={i} size={18} className="text-emerald-400 fill-emerald-400" />)}
          <span className="text-gray-400 text-sm ml-3 self-center">4.9/5 from 2,400+ reviews</span>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard
            quote="Wealthora completely transformed my investment strategy. My portfolio has grown consistently every year."
            name="Rahul Sharma"
            location="Mumbai"
            rating={5}
          />
          <TestimonialCard
            quote="Professional advisors and a clean investment experience. I finally feel confident about my retirement planning."
            name="Priya Mehta"
            location="Pune"
            rating={5}
          />
          <TestimonialCard
            quote="Their SIP planning and tax optimization advice has saved me lakhs. Highly recommended for long-term investors."
            name="Arjun Patel"
            location="Bangalore"
            rating={5}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-16 py-20">
        <div className="relative bg-emerald-400 text-black rounded-3xl p-16 text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-black/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <h2 className="text-5xl font-bold mb-6">Start Building Your Financial Future Today</h2>
            <p className="max-w-2xl mx-auto leading-8 mb-10 text-black/70">
              Get expert investment guidance and personalized wealth management solutions.
              Your journey to financial freedom starts here.
            </p>
            <Link to="/contact">
              <button className="bg-black text-white px-10 py-4 rounded-full font-semibold hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center gap-2 mx-auto">
                Schedule Free Consultation <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Home