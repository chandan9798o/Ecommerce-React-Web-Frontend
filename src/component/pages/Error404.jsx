
import React from 'react'
import { Link } from 'react-router'



export default function Error404() {
    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center px-5 py-12">

            <div className="bg-white w-full max-w-5xl min-h-[650px] rounded-3xl shadow-xl flex flex-col items-center justify-center text-center px-6 py-12 md:px-16">

                {/* Logo */}
                <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-10">
                    BuyNest.
                </h1>

                {/* Illustration */}
                <div className="bg-blue-100 w-44 h-44 md:w-56 md:h-56 rounded-full flex items-center justify-center mb-8">
                    <span className="text-8xl md:text-9xl">🔍</span>
                </div>

                {/* Error Code */}
                <h2 className="text-8xl md:text-9xl font-extrabold text-blue-600 tracking-wider">
                    404
                </h2>

                {/* Heading */}
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mt-5">
                    Oops! Page Not Found
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-base md:text-lg max-w-2xl mt-5 leading-8">
                    Looks like you've wandered into uncharted territory!
                    The page you're looking for might have been removed,
                    renamed, or is temporarily unavailable.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-5 mt-10 w-full sm:w-auto">

                    <Link
                        to="/"
                        className="bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 hover:-translate-y-1 transition duration-300 shadow-md"
                    >
                        ← Back to Home
                    </Link>

                    <Link
                        to={"/Product"}
                        className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition duration-300"
                    >
                        Explore Products →
                    </Link>

                </div>

                {/* Footer */}
                <p className="text-gray-400 text-sm mt-14">
                    © 2026 BuyNest. All rights reserved.
                </p>

            </div>
        </div>
    )
}
