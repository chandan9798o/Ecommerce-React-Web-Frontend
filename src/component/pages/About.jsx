import React from 'react'


export default function About() {
  return (
    <>
      <div className="bg-gray-50 min-h-screen">

        {/* Hero Section */}
        <section className="bg-blue-100 py-16 px-5 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About Us
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Welcome to Bagtech Store! We believe in providing quality products,
            affordable prices and an amazing shopping experience.
          </p>
        </section>

        {/* About Our Store */}
        <section className="max-w-7xl mx-auto px-5 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-5">
                Who We Are
              </h2>

              <p className="text-gray-600 leading-7 mb-4">
                Bagtech Store is an online shopping destination where you can
                discover a wide range of products across different categories.
                We aim to make shopping simple, convenient and affordable.
              </p>

              <p className="text-gray-600 leading-7">
                From fashion and electronics to everyday essentials, we bring
                everything together in one place to make your shopping easier.
              </p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                alt="Our Store"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>

          </div>
        </section>

        {/* Mission and Vision */}
        <section className="bg-white py-16 px-5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="bg-blue-50 p-8 rounded-2xl">
              <div className="text-4xl mb-4">🎯</div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h2>

              <p className="text-gray-600 leading-7">
                Our mission is to provide customers with high-quality products,
                affordable prices and a smooth online shopping experience.
                Customer satisfaction is our top priority.
              </p>
            </div>

            <div className="bg-orange-50 p-8 rounded-2xl">
              <div className="text-4xl mb-4">🚀</div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Vision
              </h2>

              <p className="text-gray-600 leading-7">
                Our vision is to become a trusted online shopping destination
                by continuously improving our products, services and customer
                experience.
              </p>
            </div>

          </div>
        </section>

        {/* Why Choose Us */}
        <section className="max-w-7xl mx-auto px-5 py-16">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white p-7 rounded-xl shadow-sm text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="font-bold text-lg">Quality Products</h3>
              <p className="text-gray-500 text-sm mt-3">
                We focus on providing quality products to our customers.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-bold text-lg">Affordable Prices</h3>
              <p className="text-gray-500 text-sm mt-3">
                Shop your favourite products at reasonable prices.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-bold text-lg">Fast Delivery</h3>
              <p className="text-gray-500 text-sm mt-3">
                Enjoy a convenient shopping and delivery experience.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="font-bold text-lg">Customer Support</h3>
              <p className="text-gray-500 text-sm mt-3">
                We are always ready to assist with your queries.
              </p>
            </div>

          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-blue-600 text-white py-14 px-5">

          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            <div>
              <h2 className="text-4xl font-bold">500+</h2>
              <p className="mt-2 text-blue-100">Products</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">1000+</h2>
              <p className="mt-2 text-blue-100">Happy Customers</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">50+</h2>
              <p className="mt-2 text-blue-100">Categories</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">24/7</h2>
              <p className="mt-2 text-blue-100">Customer Support</p>
            </div>

          </div>
        </section>

        {/* Bottom Section */}
        <section className="text-center px-5 py-16">

          <h2 className="text-3xl font-bold text-gray-800">
            Thank You For Choosing Us!
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Your trust and support motivate us to serve you better.
            We look forward to making your shopping experience special.
          </p>

        </section>

      </div>
    </>
  )
}