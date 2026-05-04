import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const linkClass = (path) =>
    `px-6 py-3 rounded-xl transition-all font-medium hover:scale-105 ${
      location.pathname === path
        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50/50 glass"
    }`;

  return (
    <header className="sticky top-0 z-50 glass backdrop-blur-xl shadow-2xl border-b border-white/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-5">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold gradient-text">MyApp 🚀</h1>
          </div>

          {/* Desktop Nav & Search */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <div className="relative">
              <input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 rounded-2xl glass text-sm focus:outline-none focus:ring-2 ring-blue-500/50 transition-all"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
            <nav className="flex items-center gap-1">
              <Link to="/" className={linkClass("/")}>
                Home
              </Link>
              <Link to="/MyOrder" className={linkClass("/MyOrder")}>
                Orders
              </Link>
              <Link to="/Wishlist" className={linkClass("/Wishlist")}>
                Wishlist
              </Link>
              <Link to="/Login" className={linkClass("/Login")}>
                Login
              </Link>
              <Link to="/SignupPage" className={linkClass("/SignupPage")}>
                Signup
              </Link>
            </nav>
            <button
              onClick={toggleTheme}
              className="glass px-6 py-2.5 rounded-2xl font-semibold hover:shadow-xl transition-all flex items-center gap-2"
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <button className="glass p-2 rounded-xl hover:shadow-lg transition-all">
              <span className="text-gray-400">🔍</span>
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="glass p-2.5 rounded-xl hover:shadow-lg transition-all"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <button
              onClick={toggleTheme}
              className="glass px-4 py-2 rounded-xl font-semibold hover:shadow-xl transition-all"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden glass backdrop-blur-xl p-4 rounded-2xl mx-4 mb-4 shadow-2xl animate-float">
            <nav className="flex flex-col gap-3 py-4">
              <Link
                to="/"
                className={linkClass("/")}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/MyOrder"
                className={linkClass("/MyOrder")}
                onClick={() => setIsMenuOpen(false)}
              >
                Orders
              </Link>
              <Link
                to="/Wishlist"
                className={linkClass("/Wishlist")}
                onClick={() => setIsMenuOpen(false)}
              >
                Wishlist
              </Link>
              <Link
                to="/Login"
                className={linkClass("/Login")}
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/SignupPage"
                className={linkClass("/SignupPage")}
                onClick={() => setIsMenuOpen(false)}
              >
                Signup
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
