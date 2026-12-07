
import React from 'react'

export default function Login() {
    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-10">
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                {/* Logo */}
                <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
                    BuyNest
                </h1>

                {/* Heading */}
                <h2 className="text-2xl font-bold text-gray-800 text-center">
                    Welcome Back!
                </h2>

                <p className="text-gray-500 text-center mt-2 mb-8">
                    Please enter your details to sign in.
                </p>

                {/* Email */}
                <div className="mb-5">
                    <label className="block text-gray-700 font-medium mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Forgot Password */}
                <div className="text-right mb-6">
                    <a href="#" className="text-blue-600 text-sm hover:underline">
                        Forgot Password?
                    </a>
                </div>

                {/* Login Button */}
                <button className="w-full  cursor-pointer bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
                    Sign In
                </button>

                {/* Signup Link */}
                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?
                    <a href="#" className="text-blue-600 font-semibold ml-1 hover:underline">
                        Sign Up
                    </a>
                </p>

            </div>
        </div>
    )
}
