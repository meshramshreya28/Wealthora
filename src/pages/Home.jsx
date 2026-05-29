import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ServiceCard from "../components/ServiceCard"
import { ShieldCheck, Wallet, BarChart3, Landmark, TrendingUp, Users } from "lucide-react"
import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <p className="text-emerald-400 mb-4 tracking-widest text-sm uppercase">
          Trusted Financial Growth Platform
        </p>
        <h1 className="text-5xl md:text-7xl font-bold max-w-5xl leading-tight">
          Smart Wealth Management For Modern Investors
        </h1>
        <p className="text-gray-400 mt-6 max-w-2xl text-lg leading-8">
          Build long-term financial success through personalized investment planning,
          mutual funds, retirement strategies, and wealth advisory services.
        </p>
        <div className="flex gap-4 mt-10 flex-wrap justify-center">
          <Link to="/contact">
            <button className="bg-emerald-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Get Started
            </button>
          </Link>
          <Link to="/services">
            <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition">
              Our Services
            </button>
          </Link>
        </div>
      </section>

      {/* STATS */}
      <section className="grid md:grid-cols-4 gap-6 px-8 py-20">
        <div className="bg-white/5 p-8 rounded-3xl text-center">
          <h1 className="text-4xl font-bold text-emerald-400">10K+</h1>
          <p className="text-gray-400 mt-3">Happy Investors</p>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl text-center">
          <h1 className="text-4xl font-bold text-emerald-400">₹120Cr+</h1>
          <p className="text-gray-400 mt-3">Assets Managed</p>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl text-center">
          <h1 className="text-4xl font-bold text-emerald-400">15+</h1>
          <p className="text-gray-400 mt-3">Years Experience</p>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl text-center">
          <h1 className="text-4xl font-bold text-emerald-400">98%</h1>
          <p className="text-gray-400 mt-3">Client Satisfaction</p>
        </div>
      </section>

      {/* ABOUT OVERVIEW */}
      <section className="grid md:grid-cols-2 gap-12 px-8 py-20 items-center">
        <div>
          <p className="text-emerald-400 mb-4 uppercase tracking-widest text-sm">About Wealthora</p>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            We Help You Build Lasting Financial Freedom
          </h1>
          <p className="text-gray-400 leading-8 mb-6">
            Wealthora is a modern financial advisory platform founded with a mission to make
            wealth management accessible, transparent, and personalized for every investor.
          </p>
          <p className="text-gray-400 leading-8 mb-8">
            From mutual funds to retirement planning, our experienced advisors craft
            strategies aligned with your unique financial goals.
          </p>
          <Link to="/about">
            <button className="bg-emerald-400 text-black px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
              Learn More
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-emerald-400 text-black p-8 rounded-3xl">
            <TrendingUp size={36} />
            <h3 className="text-xl font-bold mt-4 mb-2">Growth Focused</h3>
            <p className="text-sm leading-6">Strategies built for consistent long-term returns.</p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <Users size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Client First</h3>
            <p className="text-sm leading-6 text-gray-400">Your goals are the center of every decision.</p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <ShieldCheck size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Secure & Trusted</h3>
            <p className="text-sm leading-6 text-gray-400">SEBI-compliant and transparent practices.</p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <Landmark size={36} className="text-emerald-400" />
            <h3 className="text-xl font-bold mt-4 mb-2">Expert Advisors</h3>
            <p className="text-sm leading-6 text-gray-400">15+ years of proven financial expertise.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-8 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-sm">What We Offer</p>
        <h1 className="text-5xl font-bold text-center mb-16">Financial Services</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard icon={<Wallet size={40} />} title="Mutual Funds" description="Smart diversified investment opportunities designed for stable long-term growth." />
          <ServiceCard icon={<BarChart3 size={40} />} title="Wealth Advisory" description="Personalized investment strategies aligned with your unique financial goals." />
          <ServiceCard icon={<ShieldCheck size={40} />} title="Retirement Planning" description="Secure your future with strategic retirement and long-term savings solutions." />
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <button className="border border-emerald-400 text-emerald-400 px-8 py-4 rounded-full font-semibold hover:bg-emerald-400 hover:text-black transition">
              View All Services
            </button>
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-8 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-sm">Why Us</p>
        <h1 className="text-5xl font-bold text-center mb-16">Why Choose Wealthora</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-emerald-400 text-black p-10 rounded-3xl">
            <Landmark size={45} />
            <h2 className="text-3xl font-bold mt-5 mb-4">Trusted Financial Experts</h2>
            <p className="leading-8">
              Our experienced advisors help clients build sustainable wealth with
              confidence, transparency, and a proven track record.
            </p>
          </div>
          <div className="bg-white/5 p-10 rounded-3xl">
            <h2 className="text-3xl font-bold mb-5">Personalized Strategies</h2>
            <p className="text-gray-400 leading-8">
              Every investor has different goals. We craft customized investment solutions
              tailored to your financial journey, risk appetite, and timeline.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-8 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-sm">Our Process</p>
        <h1 className="text-5xl font-bold text-center mb-16">How It Works</h1>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Consultation", desc: "We understand your financial goals and investment preferences." },
            { step: "02", title: "Planning", desc: "We design a customized investment strategy just for you." },
            { step: "03", title: "Investment", desc: "We execute your plan with secure, proven instruments." },
            { step: "04", title: "Growth", desc: "We monitor and optimize your portfolio for consistent growth." },
          ].map((item) => (
            <div key={item.step} className="bg-white/5 rounded-3xl p-8 text-center">
              <h1 className="text-5xl font-bold text-emerald-400 mb-5">{item.step}</h1>
              <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
              <p className="text-gray-400 leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INVESTMENT SOLUTIONS */}
      <section className="px-8 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-sm">Investment Solutions</p>
        <h1 className="text-5xl font-bold text-center mb-16">Plans For Every Investor</h1>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Starter Plan", price: "₹5,000", desc: "Perfect for beginners starting their investment journey." },
            { title: "Growth Plan", price: "₹15,000", desc: "Advanced strategies for building serious wealth." },
            { title: "Premium Plan", price: "₹30,000", desc: "Exclusive management for high-value investors." },
          ].map((plan) => (
            <div key={plan.title} className="bg-white/5 rounded-3xl p-8 hover:-translate-y-2 transition">
              <h2 className="text-2xl font-bold mb-3">{plan.title}</h2>
              <h1 className="text-4xl font-bold text-emerald-400 mb-4">{plan.price}</h1>
              <p className="text-gray-400 leading-7 mb-6">{plan.desc}</p>
              <Link to="/solutions">
                <button className="w-full border border-emerald-400 text-emerald-400 py-3 rounded-full font-semibold hover:bg-emerald-400 hover:text-black transition">
                  Choose Plan
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-8 py-20">
        <p className="text-emerald-400 text-center mb-4 uppercase tracking-widest text-sm">Client Reviews</p>
        <h1 className="text-5xl font-bold text-center mb-16">What Clients Say</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 p-8 rounded-3xl">
            <p className="text-gray-300 leading-8">"Wealthora completely transformed my investment strategy. My portfolio has grown consistently every year."</p>
            <h3 className="mt-6 font-bold text-emerald-400">— Rahul Sharma</h3>
            <p className="text-gray-500 text-sm">Mumbai</p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <p className="text-gray-300 leading-8">"Professional advisors and a clean investment experience. I finally feel confident about my retirement planning."</p>
            <h3 className="mt-6 font-bold text-emerald-400">— Priya Mehta</h3>
            <p className="text-gray-500 text-sm">Pune</p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <p className="text-gray-300 leading-8">"Their SIP planning and tax optimization advice has saved me lakhs. Highly recommended for long-term investors."</p>
            <h3 className="mt-6 font-bold text-emerald-400">— Arjun Patel</h3>
            <p className="text-gray-500 text-sm">Bangalore</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-20">
        <div className="bg-emerald-400 text-black rounded-3xl p-16 text-center">
          <h1 className="text-5xl font-bold mb-6">Start Building Your Financial Future Today</h1>
          <p className="max-w-2xl mx-auto leading-8 mb-10">
            Get expert investment guidance and personalized wealth management solutions.
            Your journey to financial freedom starts here.
          </p>
          <Link to="/contact">
            <button className="bg-black text-white px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
              Schedule Free Consultation
            </button>
          </Link>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Home