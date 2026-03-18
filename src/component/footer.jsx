import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold font-['Geologica']">TravHub</h3>
            <p className="text-sm text-gray-300 mt-3 leading-6">
              Discover curated travel experiences, trusted routes, and easy booking
              for your next adventure.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/destination" className="hover:text-white">Destination</Link></li>
              <li><Link to="/tours" className="hover:text-white">Tours</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>6391 Elgin St, Celina, Delaware</li>
              <li>exam126@gmail.com</li>
              <li>+1 (302) 000-0000</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Office Hours</h4>
            <p className="text-sm text-gray-300">Mon - Sat: 9:00 AM - 10:00 PM</p>
            <button className="mt-4 bg-[#1BBC9B] hover:bg-[#159A80] transition px-5 py-2 rounded-full text-sm font-medium">
              Start Booking
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-700 text-center text-xs text-gray-400 py-4 px-4">
        (c) {new Date().getFullYear()} TravHub. All rights reserved.
      </div>
    </footer>
  );
}
