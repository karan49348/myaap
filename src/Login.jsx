import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      setIsLoading(false);
      return;
    }

    // get users from localStorage
    const users = JSON.parse(localStorage.getItem("UserSignup")) || [];

    // find user
    const validUser = users.find(
      (user) => user.email === form.email && user.password === form.password,
    );

    setTimeout(() => {
      if (validUser) {
        // Better UX
        localStorage.setItem("currentUser", JSON.stringify(validUser));
        setForm({ email: "", password: "" });
        alert("Login Successful 🎉");
        navigate("/");
      } else {
        alert("Invalid Email or Password ❌");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-75 animate-pulse" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute w-20 h-20 md:w-32 md:h-32 bg-white/10 rounded-full blur-xl animate-float"
            style={{
              top: `${20 + i * 25}%`,
              left: `${10 + i * 25}%`,
              animationDelay: `${i * 1}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
        <div className="glass backdrop-blur-3xl shadow-3xl rounded-3xl border border-white/20 p-8 lg:p-12 w-full max-w-md mx-4">
          {/* Logo/Icon */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl flex items-center justify-center shadow-2xl animate-pulse">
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
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-3">
              Welcome Back
            </h1>
            <p className="text-white/80 text-xl font-medium">
              Sign in to continue
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="relative group">
              <input
                id="email"
                type="email"
                className="peer w-full h-16 px-5 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-gradient focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <label
                htmlFor="email"
                className="absolute -top-3 left-5 px-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold rounded-full peer-focus:visible peer-valid:visible invisible transition-all duration-300"
              >
                Email Address
              </label>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-purple-500/0 group-hover:opacity-100 opacity-0 transition-all duration-500 pointer-events-none" />
            </div>

            {/* Password Field */}
            <div className="relative group">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="peer w-full h-16 px-5 pr-12 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl focus:border-gradient focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 text-lg text-white/95 placeholder-transparent group-hover:border-white/40"
                placeholder=" "
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <label
                htmlFor="password"
                className="absolute -top-3 left-5 px-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold rounded-full peer-focus:visible peer-valid:visible invisible transition-all duration-300"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:scale-110 transition-all"
              >
                {showPassword ? (
                  <svg
                    className="w-6 h-6 text-white/80"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13.875 8.268a1.25 1.25 0 10-2.75 0v1.462a3.024 3.024 0 00-1.393 2.546l.553 3.981a1.25 1.25 0 101.4-.175.875.875 0 00-.044-.44l-.553-.981a1.25 1.25 0 10-.4.762l.553.981a.875.875 0 00.156.2l.008.004a3.024 3.024 0 001.393 2.546V16.73a1.25 1.25 0 102.75 0v-1.462a3.024 3.024 0 00-1.393-2.546l-.553-.981a1.25 1.25 0 10.4-.762l.553.981a.875.875 0 00-.156-.2l-.008-.004a3.024 3.024 0 00-1.393-2.546zM10 6.25a3.75 3.75 0 110 7.5 3.75 3.75 0 010-7.5z" />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6 text-white/80"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-16 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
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
                  Signing in...
                </>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-white/60 text-sm mb-4">Don't have an account?</p>
            <button
              type="button"
              onClick={() => navigate("/SignupPage")}
              className="w-full py-3 px-6 border-2 border-white/30 glass backdrop-blur-xl rounded-2xl text-white font-semibold hover:border-white/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
