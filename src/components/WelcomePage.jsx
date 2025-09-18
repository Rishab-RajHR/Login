import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-gray-50 px-6 py-10">
      {/* Top Empty Space */}
      <div className="flex-1"></div>

      {/* Content Section */}
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Welcome to PopX
        </h1>
        <p className="text-gray-600 mb-8">
          Here you will find a community that understands and supports you.
        </p>

        {/* Create Account Button */}
        <button
          onClick={() => navigate("/create-account")}
          className="w-full bg-green-600 text-white py-3 rounded-md font-medium hover:bg-green-700 transition duration-300 mb-4"
        >
          Create Account
        </button>

        {/* Already Registered Button */}
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-red-200 text-green-900 py-3 rounded-md font-medium hover:bg-green-300 transition duration-300"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
