import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      alert("Please fill all fields");
      setIsLoading(false);
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      setIsLoading(false);
      return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem("UserSignup")) || [];
    if (users.find((user) => user.email === form.email)) {
      alert("Email already exists");
      setIsLoading(false);
      return;
    }

    // Add user
    const newUser = { ...form, id: Date.now() };
    users.push(newUser);
    localStorage.setItem("UserSignup", JSON.stringify(users));

    setTimeout(() => {
      alert("Signup successful! You can now login.");
      setForm({ name: "", email: "", password: "", confirmPassword: "" });
      navigate("/Login");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-75 animate-pulse" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-24 h-24 md:w-40 md:h-40 bg-white/5 rounded-full blur-2xl animate-float"
            style={{
              top: `${10 + i * 30}%`,
              right: `${10 + i * 20}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
        <div className="glass backdrop-blur-3xl shadow-3xl rounded-3xl border border-white/20 p-8 lg:p-12 w-full max-w-lg mx-4">
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-pink-400 to-rose-500 rounded-3xl flex items-center justify-center shadow-2xl">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M18 10a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0zm8.586 6.414A4 4 0 0012 16a4 4 0 00-2.586.586L6 18l2.414-2.414zM10 14a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-3">
              Create Account
            </h1>
            <p className="text-white/80 text-xl font-medium">
              Join MyApp today
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="relative group">
              <input
                id="name"
                type="text"
                className="peer w-full h-14 px-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-pink-400/80 focus:ring-4 focus:ring-pink-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <label
                htmlFor="name"
                className="absolute -top-2.5 left-5 px-3 bg-gradient-to-r from-pink-400 to-orange-500 text-white text-sm font-bold rounded-full peer-focus:opacity-100 peer-valid:opacity-100 opacity-0 transition-all duration-300 peer-focus:left-3 peer-valid:left-3 peer-valid:text-xs peer-focus:text-xs"
              >
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative group">
              <input
                id="email"
                type="email"
                className="peer w-full h-14 px-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-pink-400/80 focus:ring-4 focus:ring-pink-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <label
                htmlFor="email"
                className="absolute -top-2.5 left-5 px-3 bg-gradient-to-r from-pink-400 to-orange-500 text-white text-sm font-bold rounded-full peer-focus:opacity-100 peer-valid:opacity-100 opacity-0 transition-all duration-300 peer-focus:left-3 peer-valid:left-3 peer-valid:text-xs peer-focus:text-xs"
              >
                Email
              </label>
            </div>

            {/* Password */}
            <div className="relative group">
              <input
                id="password"
                type="password"
                className="peer w-full h-14 px-5 pr-12 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-pink-400/80 focus:ring-4 focus:ring-pink-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <label
                htmlFor="password"
                className="absolute -top-2.5 left-5 px-3 bg-gradient-to-r from-pink-400 to-orange-500 text-white text-sm font-bold rounded-full peer-focus:opacity-100 peer-valid:opacity-100 opacity-0 transition-all duration-300 peer-focus:left-3 peer-valid:left-3 peer-valid:text-xs peer-focus:text-xs"
              >
                Password
              </label>
            </div>

            {/* Confirm Password */}
            <div className="relative group">
              <input
                id="confirmPassword"
                type="password"
                className="peer w-full h-14 px-5 pr-12 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-pink-400/80 focus:ring-4 focus:ring-pink-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                required
              />
              <label
                htmlFor="confirmPassword"
                className="absolute -top-2.5 left-5 px-3 bg-gradient-to-r from-pink-400 to-orange-500 text-white text-sm font-bold rounded-full peer-focus:opacity-100 peer-valid:opacity-100 opacity-0 transition-all duration-300 peer-focus:left-3 peer-valid:left-3 peer-valid:text-xs peer-focus:text-xs"
              >
                Confirm Password
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-16 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 hover:from-pink-600 hover:via-rose-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-6 w-6 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Creating...
                </>
              ) : (
                "Create Account →"
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-white/60 text-sm">Already have an account?</p>
            <button
              type="button"
              onClick={() => navigate("/Login")}
              className="w-full py-3 px-6 border-2 border-white/30 glass backdrop-blur-xl rounded-2xl text-white font-semibold hover:border-white/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 mt-3"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
