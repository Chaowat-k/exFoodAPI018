import Link from "next/link"

const IndexPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947')] bg-cover bg-center h-[500px] flex items-center justify-center">
        <div className="bg-black/60 p-10 rounded-xl text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Steak House
          </h1>
          <p className="mb-6 text-lg">
            หน้านี้ AI 100%
          </p>

          <Link href="/menus">
            <button className="bg-red-500 px-6 py-3 rounded-lg hover:bg-red-600 transition">
              View Menu
            </button>
          </Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto py-16 px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">🥩 Premium Steak</h3>
            <p className="text-gray-600">
              High quality steak imported from the best farms.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">👨‍🍳 Expert Chef</h3>
            <p className="text-gray-600">
              Cooked by professional chefs with experience.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">🚚 Fast Delivery</h3>
            <p className="text-gray-600">
              Get your favorite food delivered quickly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IndexPage