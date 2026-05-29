import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Blog() {

  const blogs = [
    {
      title: "5 Smart Investment Strategies For Beginners",
      desc: "Learn how to start investing wisely and build long-term wealth."
    },
    {
      title: "Why SIP Investments Are Powerful",
      desc: "Discover how systematic investments create consistent growth."
    },
    {
      title: "Retirement Planning Made Simple",
      desc: "Understand how to prepare financially for your future."
    },
    {
      title: "Tax Saving Investment Options",
      desc: "Explore investment opportunities that help save taxes."
    },
    {
      title: "How To Build A Diversified Portfolio",
      desc: "Reduce risk and improve returns through diversification."
    },
    {
      title: "Mutual Funds vs Stocks",
      desc: "Compare different investment methods and choose wisely."
    },
  ]

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      <section className="text-center px-8 py-24">

        <p className="text-emerald-400 mb-4">
          Financial Insights
        </p>

        <h1 className="text-6xl font-bold mb-8">
          Latest Investment Articles
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">

          Stay updated with modern investment strategies,
          financial planning insights, and wealth management tips.

        </p>

      </section>

      <section className="grid md:grid-cols-3 gap-8 px-8 py-20">

        {blogs.map((blog, index) => (

          <div
            key={index}
            className="bg-white/5 rounded-3xl p-8 hover:-translate-y-2 transition"
          >

            <h2 className="text-2xl font-bold mb-5">
              {blog.title}
            </h2>

            <p className="text-gray-400 leading-8">
              {blog.desc}
            </p>

            <button className="mt-8 text-emerald-400 font-semibold">
              Read More →
            </button>

          </div>

        ))}

      </section>

      <Footer />

    </div>
  )
}

export default Blog