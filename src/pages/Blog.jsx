import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import {
  ArrowRight,
  Calendar,
  Clock3,
  TrendingUp,
  BadgeDollarSign,
  PieChart,
} from "lucide-react"

function Blog() {

  const blogs = [
    {
      title: "5 Smart Investment Strategies For Beginners",
      desc: "Learn how to start investing wisely and build long-term wealth with low-risk strategies.",
      icon: <TrendingUp size={28} />,
      date: "May 2026",
      read: "5 min read",
    },
    {
      title: "Why SIP Investments Are Powerful",
      desc: "Discover how systematic investments create consistent growth over time.",
      icon: <BadgeDollarSign size={28} />,
      date: "May 2026",
      read: "4 min read",
    },
    {
      title: "Retirement Planning Made Simple",
      desc: "Understand how to prepare financially and secure your future confidently.",
      icon: <PieChart size={28} />,
      date: "April 2026",
      read: "6 min read",
    },
    {
      title: "Tax Saving Investment Options",
      desc: "Explore investment opportunities that help reduce taxes while growing wealth.",
      icon: <BadgeDollarSign size={28} />,
      date: "April 2026",
      read: "5 min read",
    },
    {
      title: "How To Build A Diversified Portfolio",
      desc: "Reduce investment risks and improve long-term returns through diversification.",
      icon: <PieChart size={28} />,
      date: "March 2026",
      read: "7 min read",
    },
    {
      title: "Mutual Funds vs Stocks",
      desc: "Compare investment methods and understand which option suits your goals.",
      icon: <TrendingUp size={28} />,
      date: "March 2026",
      read: "5 min read",
    },
  ]

  return (
    <div className="bg-[#030712] text-white overflow-hidden">

      <Navbar />

      {/* HERO SECTION */}

      <section className="relative px-6 md:px-12 py-28 text-center">

        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/20 blur-[140px] rounded-full" />

        <div className="relative max-w-5xl mx-auto">

          <p className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full text-emerald-400 mb-6 backdrop-blur-sm">

            Financial Insights & Wealth Tips

          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">

            Latest Investment
            <span className="text-emerald-400"> Articles</span>

          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">

            Stay updated with modern investment strategies,
            wealth management insights, retirement planning,
            and smart financial decisions.

          </p>

        </div>

      </section>

      {/* BLOG GRID */}

      <section className="px-6 md:px-12 pb-28">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {blogs.map((blog, index) => (

            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl hover:-translate-y-3 hover:border-emerald-400/30 transition duration-500"
            >

              {/* ICON */}

              <div className="w-16 h-16 rounded-2xl bg-emerald-400/10 flex items-center justify-center text-emerald-400 mb-8 group-hover:scale-110 transition">

                {blog.icon}

              </div>

              {/* META */}

              <div className="flex items-center gap-5 text-sm text-gray-400 mb-5">

                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {blog.date}
                </div>

                <div className="flex items-center gap-2">
                  <Clock3 size={16} />
                  {blog.read}
                </div>

              </div>

              {/* TITLE */}

              <h2 className="text-2xl font-bold leading-snug mb-5 group-hover:text-emerald-400 transition">

                {blog.title}

              </h2>

              {/* DESCRIPTION */}

              <p className="text-gray-400 leading-8 mb-8">

                {blog.desc}

              </p>

              {/* BUTTON */}

              <button className="flex items-center gap-2 text-emerald-400 font-semibold group-hover:gap-4 transition-all duration-300">

                Read Article
                <ArrowRight size={18} />

              </button>

            </div>

          ))}

        </div>

      </section>

      {/* NEWSLETTER CTA */}

      <section className="px-6 md:px-12 pb-28">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-emerald-400 to-green-300 rounded-[40px] p-10 md:p-20 text-center text-black relative overflow-hidden">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/20 blur-3xl rounded-full" />

          <div className="relative">

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">

              Get Weekly Financial Insights

            </h1>

            <p className="max-w-2xl mx-auto text-lg leading-8 mb-10">

              Subscribe to receive investment tips,
              market trends, and wealth-building strategies directly in your inbox.

            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 rounded-full w-full sm:w-[400px] outline-none bg-white text-black"
              />

              <button className="bg-black hover:bg-[#111827] text-white px-8 py-4 rounded-full font-semibold transition">

                Subscribe

              </button>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default Blog