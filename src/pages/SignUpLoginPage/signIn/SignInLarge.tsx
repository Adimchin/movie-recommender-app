import { Eye, EyeOff } from "lucide-react";
import { UserAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router";

type SignInLargeProp = {
  showPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
  signInState: {
    loading: boolean;
    email: string;
    password: string;
}
  setSignInState: React.Dispatch<React.SetStateAction<{
    loading: boolean;
    email: string;
    password: string;
}>>
};

export function SignInLarge({
  showPassword,
  setShowPassword,
  setIsLogin,
  signInState,
  setSignInState
}: SignInLargeProp) {
  const { signIn } = UserAuth();
  const navigate = useNavigate();
  const handleSubmit = async () => {
    try {
      setSignInState({
        ...signInState,
        loading: true,
      });
      const result = await signIn(signInState.email, signInState.password);
      if (result.success) {
        setSignInState({
          ...signInState,
          loading: false,
        });
        navigate('/');
        alert("Sign In successful");
        return;
      }
      setSignInState({
        ...signInState,
        loading: false,
      });
      alert(result.errorMessage);
    } catch (e) {
      console.error(e);
    } finally{
      setSignInState({
        ...signInState,
        loading: false,
        password: "",
        email: "",
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setSignInState({
      ...signInState,
      [e.target.name]: e.target.value,
    });
  };

  return (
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
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-gray-200"
          >
            Email Address
          </label>
          <input
            id="login-email"
            name="email"
            value={signInState.email}
            onChange={handleInputChange}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
          />
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-gray-200"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              onChange={handleInputChange}
              value={signInState.password}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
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
        <button 
        className="w-full py-3 mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105"
        onClick={handleSubmit}
        >
          {signInState.loading ? 'Loading...' : 'Sign In'}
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
            onClick={() => {
              setIsLogin(false);
            }}
            className="text-red-500 hover:text-red-400 font-bold transition-colors"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}
