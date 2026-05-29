import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Testimonials() {

  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Wealthora transformed my financial planning journey completely."
    },
    {
      name: "Priya Mehta",
      text: "Professional advisors and excellent investment strategies."
    },
    {
      name: "Arjun Patel",
      text: "The retirement planning service was extremely helpful."
    },
    {
      name: "Sneha Kapoor",
      text: "Clean experience and personalized financial guidance."
    },
    {
      name: "Amit Verma",
      text: "Highly recommend Wealthora for long-term investments."
    },
    {
      name: "Karan Malhotra",
      text: "Excellent portfolio management and customer support."
    },
  ]

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      <section className="text-center px-8 py-24">

        <p className="text-emerald-400 mb-4">
          Client Reviews
        </p>

        <h1 className="text-6xl font-bold mb-8">
          What Our Clients Say
        </h1>

      </section>

      <section className="grid md:grid-cols-3 gap-8 px-8 py-20">

        {reviews.map((review, index) => (

          <div
            key={index}
            className="bg-white/5 rounded-3xl p-8 hover:-translate-y-2 transition"
          >

            <p className="text-gray-300 leading-8">
              "{review.text}"
            </p>

            <h2 className="mt-8 text-xl font-bold text-emerald-400">
              — {review.name}
            </h2>

          </div>

        ))}

      </section>

      <Footer />

    </div>
  )
}

export default Testimonials