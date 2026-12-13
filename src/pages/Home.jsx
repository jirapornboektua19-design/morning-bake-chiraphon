import { NavLink } from "react-router-dom"
function Home() {
  return (
    <div className="text-center py-10">

      <h1 className="text-4xl font-bold text-amber-900">
        🥐 Welcome to Morning Bake
      </h1>

      <p className="mt-4 text-gray-600">
        ยินดีต้อนรับสู่ร้าน Morning Bake
      </p>

      <img
        src="/images/home.jpeg"
        alt="Morning Bake Bakery"
        className="w-full max-w-xl mx-auto mt-8 rounded-xl shadow-lg"
      />
      
<button className="mt-6 rounded-lg bg-amber-900
                           px-6 py-3 text-white
                           hover:bg-teal-800">
         View Products
        </button>
        
    </div>
  )
}

export default Home
