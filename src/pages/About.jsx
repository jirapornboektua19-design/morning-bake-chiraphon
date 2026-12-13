
function About() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-amber-900 mb-6">
        About Us
      </h1>

      <div className="bg-white rounded-2xl shadow-md p-6 grid md:grid-cols-2 gap-8 items-center">
        <img
        src="/images/about.jpeg"
        className="w-full max-w-xl mx-auto mt-8 rounded-xl shadow-lg"
      />

        <div>
          <h2 className="text-2xl font-bold text-amber-900 mb-4">
            Morning Bake
          </h2>

          <p className="mb-3">
            Location: Nakhon Pathom, Thailand
          </p>

          <p className="mb-3">
            Opening Hours: 07:00 – 17:00
          </p>

          <p className="mb-3">
            Tel: 034-XXX-XXX
          </p>

          <p className="text-gray-600 mt-4">
            We make fresh bakery products every day
            with love and quality ingredients.
          </p>
          
        </div>
        
      </div>
    </div>
  )
}

export default About
