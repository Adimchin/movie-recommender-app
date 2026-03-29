import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function SignUpLoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background container with smooth transition */}
      <div
        className="fixed inset-0 transition-all duration-700 ease-in-out bg-cover bg-center -z-10"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&h=800&fit=crop')",
          filter: "brightness(0.4)",
        }}
      />

      {/* Black overlay for better text visibility */}
      <div className="fixed inset-0 bg-black/50 -z-10" />

      {/* Main container */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-black/40 backdrop-blur-lg rounded-lg overflow-hidden border border-white/10 shadow-2xl">
          {/* Grid Container for Both Forms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Login Form */}
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  MOVIEWORLD
                </h1>
                <p className="text-gray-300 text-sm">Welcome Back</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Login</h2>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="login-email" className="block text-sm font-medium text-gray-200">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label htmlFor="login-password" className="block text-sm font-medium text-gray-200">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot Password */}
                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center text-gray-300 hover:text-white cursor-pointer">
                    <input
                      type="checkbox"
                      className="mr-2 w-4 h-4 bg-white/10 border border-white/20 rounded cursor-pointer"
                    />
                    Remember me
                  </label>
                  <button className="text-red-500 hover:text-red-400 transition-colors font-medium">
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <button className="w-full py-3 mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105">
                  Sign In
                </button>

                {/* Divider */}
                <div className="relative flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-white/20" />
                  <span className="text-gray-400 text-xs">OR</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>

                {/* Toggle to Sign Up */}
                <p className="text-center text-gray-300">
                  Don't have an account?{" "}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="text-red-500 hover:text-red-400 font-bold transition-colors"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </div>

            {/* Sign Up Form */}
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  MOVIEWORLD
                </h1>
                <p className="text-gray-300 text-sm">Join Our Community</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Create Account</h2>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="signup-email" className="block text-sm font-medium text-gray-200">
                    Email Address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
                  />
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label htmlFor="signup-password" className="block text-sm font-medium text-gray-200">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms & Conditions */}
                <label className="flex items-start text-sm text-gray-300 hover:text-white cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-1 mr-2 w-4 h-4 bg-white/10 border border-white/20 rounded cursor-pointer"
                  />
                  <span>
                    I agree to the{" "}
                    <button className="text-red-500 hover:text-red-400 transition-colors font-medium">
                      Terms & Conditions
                    </button>
                  </span>
                </label>

                {/* Sign Up Button */}
                <button className="w-full py-3 mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105">
                  Create Account
                </button>

                {/* Divider */}
                <div className="relative flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-white/20" />
                  <span className="text-gray-400 text-xs">OR</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>

                {/* Toggle to Login */}
                <p className="text-center text-gray-300">
                  Already have an account?{" "}
                  <button
                    onClick={() => setIsLogin(true)}
                    className="text-red-500 hover:text-red-400 font-bold transition-colors"
                  >
                    Login
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Overlay that covers one form */}
          <div
            className={`absolute top-0 w-1/2 h-full bg-black/40 backdrop-blur-lg border-l border-white/10 transition-all duration-700 ease-in-out ${
              isLogin ? "left-1/2" : "left-0"
            }`}
          />
        </div>

        {/* Footer text */}
        <p className="text-center text-gray-400 text-xs mt-6">
          © 2024 MovieWorld. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default SignUpLoginPage;
