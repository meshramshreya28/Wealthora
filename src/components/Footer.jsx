import { Link } from "react-router-dom"

function Footer() {
  return (

    <footer className="border-t border-white/10 mt-20 px-8 py-14">

      <div className="grid md:grid-cols-3 gap-10">

        <div>

          <h1 className="text-3xl font-bold text-emerald-400 mb-4">
            Wealthora
          </h1>

          <p className="text-gray-400 leading-7">

            Modern wealth management and investment solutions
            designed for long-term financial growth.

          </p>

        </div>

        <div>

          <h2 className="text-xl font-semibold mb-5">
            Quick Links
          </h2>

          <div className="flex flex-col gap-3 text-gray-400">

            <Link to="/" className="hover:text-emerald-400 transition">Home</Link>
            <Link to="/about" className="hover:text-emerald-400 transition">About</Link>
            <Link to="/services" className="hover:text-emerald-400 transition">Services</Link>
            <Link to="/solutions" className="hover:text-emerald-400 transition">Solutions</Link>
            <Link to="/contact" className="hover:text-emerald-400 transition">Contact</Link>

          </div>

        </div>

        <div>

          <h2 className="text-xl font-semibold mb-5">
            Contact
          </h2>

          <div className="space-y-3 text-gray-400">

            <p>Nagpur, Maharashtra, India</p>

            <p>meshramshreya28@gmail.com</p>

            <p>+91 92846 31329</p>

          </div>

        </div>

      </div>

      <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500">

        © 2026 Wealthora. All rights reserved. | Designed & Built by Shreya Meshram

      </div>

    </footer>
  )
}

export default Footer