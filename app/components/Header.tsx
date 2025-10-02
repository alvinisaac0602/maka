import React from "react";
import Link from "next/link"; // If not using Next.js, replace with <a href="/">...</a>

const Header = () => {
  return (
    <header className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Left: Logo (clickable to home) */}
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <img src="/logo.png" alt="MAKA Logo" className="h-8 w-8" />
        <h1 className="text-xl font-bold text-gray-800">MAKA</h1>
      </Link>

      {/* Middle: Search */}
      <div className="flex-1 flex justify-center">
        <input
          type="text"
          placeholder="Search for apartments..."
          className="w-1/2 border border-gray-300 rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700">
          Search
        </button>
      </div>

      {/* Right: Buttons */}
      <div className="flex items-center gap-4">
        <Link href="/landlord">
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Landlord
          </button>
        </Link>
        <Link href="/tenant">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Tenant
          </button>
        </Link>
        <Link href="/signin">
          <button className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100">
            Sign In
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
