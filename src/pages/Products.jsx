
const products = [
  {
    id: 1,
    name: 'Croissant',
    description: 'Buttery and flaky French pastry.',
    price: 55,
    image: '/images/croissant.jpeg',
  },
  {
    id: 2,
    name: 'Chocolate Muffin',
    description: 'Soft muffin with rich chocolate.',
    price: 45,
    image: '/images/muffin.jpeg',
  },
  {
    id: 3,
    name: 'Sourdough',
    description: 'Traditional artisan sourdough bread.',
    price: 120,
    image: '/images/sourdough.jpeg',
  },
]

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg text-amber-900">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mt-2">
          {product.description}
        </p>
        <p className="text-amber-800 font-bold mt-3">
          {product.price} บาท
        </p>
      </div>
    </div>
  )
}

function Products() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold text-amber-900 mb-6">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Products
