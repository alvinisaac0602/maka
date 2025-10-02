import React from "react";
import Link from "next/link"; // Remove if not using Next.js

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left: Logo & About */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="MAKA Logo" className="h-8 w-8" />
            <h1 className="text-xl font-bold text-white">MAKA</h1>
          </div>
          <p className="text-gray-400">
            Find your next home or list your property with ease. MAKA connects tenants and landlords seamlessly across Uganda.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">Instagram</a>
          </div>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h2 className="text-white font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="/tenant" className="hover:text-white">Tenant</Link>
            </li>
            <li>
              <Link href="/landlord" className="hover:text-white">Landlord</Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-white">Sign In</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Right: Contact Info */}
        <div>
          <h2 className="text-white font-semibold mb-4">Contact</h2>
          <p className="text-gray-400">Email: info@makagh.com</p>
          <p className="text-gray-400">Phone: +256 700 000 000</p>
          <p className="text-gray-400">Address: Kampala, Uganda</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-6 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} MAKA. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

