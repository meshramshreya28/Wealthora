function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-white/5 p-8 rounded-3xl hover:-translate-y-2 transition duration-300 group">

      <div className="text-emerald-400 mb-5 group-hover:scale-110 transition duration-300">
        {icon}
      </div>

      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>

      <p className="text-gray-400 leading-7">
        {description}
      </p>

    </div>
  )
}

export default ServiceCard