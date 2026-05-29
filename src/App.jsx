import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Solutions from "./pages/Solutions"
import Contact from "./pages/Contact"

import Blog from "./pages/Blog"
import Calculator from "./pages/Calculator"
import FAQ from "./pages/FAQ"
import Testimonials from "./pages/Testimonials"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/services" element={<Services />} />

        <Route path="/solutions" element={<Solutions />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/calculator" element={<Calculator />} />

        <Route path="/faq" element={<FAQ />} />

        <Route path="/testimonials" element={<Testimonials />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App