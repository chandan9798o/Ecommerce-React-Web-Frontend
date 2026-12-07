import React from 'react'



export default function Contact() {
  return (
    <div>
    <div className="min-h-screen bg-gray-50 px-5 py-12">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Contact Us
          </h1>
          <p className="text-gray-500">
            We'd love to hear from you. Get in touch with us!
          </p>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Contact Information */}
          <div className="bg-blue-600 text-white p-10">
            <h2 className="text-2xl font-bold mb-4">
              Get In Touch
            </h2>

            <p className="text-blue-100 mb-10">
              Have any questions or suggestions? Feel free to contact us.
              Our team is always ready to help you.
            </p>

            <div className="space-y-7">

              <div>
                <h3 className="font-semibold text-lg">📍 Address</h3>
                <p className="text-blue-100">
                  Lucknow, Uttar Pradesh, India
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">📞 Phone</h3>
                <p className="text-blue-100">
                  +91 XXX XXX XXXX
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">✉️ Email</h3>
                <p className="text-blue-100">
                  support@example.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">⏰ Working Hours</h3>
                <p className="text-blue-100">
                  Monday - Saturday: 9 AM - 6 PM
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="p-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-7">
              Send Us A Message
            </h2>

            <form className="space-y-5">

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            We're Here To Help!
          </h2>
          <p className="text-gray-500">
            Thank you for choosing us. Your satisfaction is our priority.
          </p>
        </div>

      </div>
    </div>
    </div>
  )
}
