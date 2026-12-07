import React from 'react'

export default function Home() {
const categories = [
'Men Fashion',
'Women Fashion',
'Electronics',
'Shoes',
'Watches',
'Accessories'
]

return (
   
<>
<div className="bg-gray-50 min-h-screen">

  {/* Hero Section */}
  <section className="bg-blue-100 text-center py-20 px-5">

    <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
      Welcome To BuyNest Store
    </h1>

    <p className="text-gray-600 mt-4 text-lg">
      Find your favourite products at the best prices.
    </p>

    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg mt-6 hover:bg-blue-700 transition cursor-pointer">
      Shop Now
    </button>

  </section>

  {/* Categories Section */}
  <section className="max-w-7xl mx-auto px-5 py-12">

    <h2 className="text-3xl font-bold text-center mb-8">
      Shop By Category
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">

      {categories.map((item, index) => (

        <div
          key={index}
          className="bg-white border rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
        >
          <h3 className="font-semibold text-gray-800">
            {item}
          </h3>
        </div>

      ))}

    </div>

  </section>

  {/* Products Section */}
  
{/* Products Section */}
<section className="max-w-7xl mx-auto px-5 py-10">

  <h2 className="text-3xl font-bold text-center mb-8">
    Featured Products
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {[
      { name: 'T-Shirt', image: '/pictures/tshirt.jpg' },
      { name: 'Shoes', image: '/pictures/shoes.jpg' },
      { name: 'Smart Watch', image: '/pictures/smartwatch.jpg' },
      { name: 'Headphone', image: '/pictures/hd.jpg' }
    ].map((item, index) => (

      <div
        key={index}
        className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-xl transition"
      >

        <div className=" bg-gray-100 rounded-lg flex items-center justify-center">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-contain rounded-xl cursor-pointer"
          />
        </div>

        <h3 className="text-xl font-bold mt-4">
          {item.name}
        </h3>

        <p className="text-green-600 font-semibold mt-2">
          ₹999
        </p>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition">
          Add To Cart
        </button>

      </div>

    ))}

  </div>
</section>


</div>
</>

)
}