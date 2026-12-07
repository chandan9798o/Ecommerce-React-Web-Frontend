
import React from 'react'
import ProductData from '../Data/ProductData'
import { Link } from 'react-router'


export default function ProductCard() {
  return (
    <>
    <section className="py-10 px-5">

      <h2 className="text-3xl font-bold text-center mb-8">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {ProductData.map((item) => (

          <div
            key={item.id}
            className="hover:scale-105 transition-all duration-100 border cursor-pointer  rounded-xl shadow-md overflow-hidden p-4 hover:shadow-xl transition duration-300"
          >

            {/* Product Image */}
          <Link to = {`/Product/${item.id}`}>
          <img 
              src={item.image}
              alt={item.title}
              className="w-full h-52 object-cover rounded-lg"
            />

          </Link>
            {/* Product Details */}
            <div className="mt-4">

              <span className="text-sm text-gray-500">
                {item.category}
              </span>

              <h3 className="text-xl font-bold mt-1">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {item.description}
              </p>

              {/* Product Price */}
              <div className="flex items-center gap-3 mt-3 flex-wrap">

                <span className="text-xl font-bold text-green-600">
                  ₹{item.price}
                </span>

                <span className="text-gray-400 line-through">
                  ₹{item.oldPrice}
                </span>

                <span className="text-red-500 text-sm font-semibold">
                  {item.discount}
                </span>

              </div>

              {/* Rating */}
              <p className="mt-2 text-sm">
                ⭐ {item.rating} ({item.reviews} Reviews)
              </p>

              {/* Add to Cart Button */}
              <button className=" cursor-pointer w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition">
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
    </>
  )
}


