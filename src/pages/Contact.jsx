import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Contact() {

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = "Name is required"
    if (!form.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email"
    if (!form.phone.trim()) newErrors.phone = "Phone number is required"
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) newErrors.phone = "Enter a valid 10-digit number"
    if (!form.message.trim()) newErrors.message = "Message cannot be empty"
    return newErrors
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  const handleSubmit = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)
    setForm({ name: "", email: "", phone: "", message: "" })
  }

  return (
    <div className="bg-[#07111f] text-white">

      <Navbar />

      <section className="text-center px-8 py-24">
        <p className="text-emerald-400 mb-4">Contact Wealthora</p>
        <h1 className="text-6xl font-bold mb-8">Let's Discuss Your Financial Goals</h1>
        <p className="max-w-3xl mx-auto text-gray-400 leading-8 text-lg">
          Connect with our financial experts for personalized investment guidance and wealth management solutions.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-10 px-8 py-20 max-w-6xl mx-auto">

        {/* LEFT */}
        <div className="bg-white/5 rounded-3xl p-10">
          <h1 className="text-4xl font-bold mb-8">Get In Touch</h1>
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400">Location</h2>
              <p className="text-gray-400 mt-2 leading-7">Nagpur, Maharashtra, India</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-emerald-400">Email</h2>
              <p className="text-gray-400 mt-2">meshramshreya28@gmail.com</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-emerald-400">Phone</h2>
              <p className="text-gray-400 mt-2">+91 92846 31329</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-emerald-400">Working Hours</h2>
              <p className="text-gray-400 mt-2">Monday – Friday : 9 AM – 6 PM</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white/5 rounded-3xl p-10">

          <h1 className="text-4xl font-bold mb-8">Send Message</h1>

          {submitted ? (

            <div className="bg-emerald-400/10 border border-emerald-400 rounded-2xl p-8 text-center">
              <div className="text-emerald-400 text-5xl mb-4">✓</div>
              <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
              <p className="text-gray-400">Our team will get back to you within 24 hours.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 bg-emerald-400 text-black px-6 py-3 rounded-full font-semibold"
              >
                Send Another
              </button>
            </div>

          ) : (

            <div className="space-y-5">

              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full bg-[#0b1728] border p-4 rounded-xl outline-none transition ${errors.name ? "border-red-500" : "border-white/10 focus:border-emerald-400"}`}
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full bg-[#0b1728] border p-4 rounded-xl outline-none transition ${errors.email ? "border-red-500" : "border-white/10 focus:border-emerald-400"}`}
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  className={`w-full bg-[#0b1728] border p-4 rounded-xl outline-none transition ${errors.phone ? "border-red-500" : "border-white/10 focus:border-emerald-400"}`}
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <textarea
                  rows="5"
                  name="message"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={handleChange}
                  className={`w-full bg-[#0b1728] border p-4 rounded-xl outline-none transition ${errors.message ? "border-red-500" : "border-white/10 focus:border-emerald-400"}`}
                ></textarea>
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-emerald-400 text-black py-4 rounded-full font-semibold hover:scale-105 transition"
              >
                Submit Message
              </button>

            </div>

          )}

        </div>

      </section>

      <Footer />

    </div>
  )
}

export default Contact