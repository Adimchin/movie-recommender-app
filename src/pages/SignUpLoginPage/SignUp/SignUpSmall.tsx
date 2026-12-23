import { Eye, EyeOff } from "lucide-react";
import { UserAuth } from "../../../context/AuthContext";

type SignUpSmallProp = {
  showPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
  signUpState: {
    loading: boolean;
    email: string;
    password: string;
  };
  setSignUpState: React.Dispatch<
    React.SetStateAction<{
      loading: boolean;
      email: string;
      password: string;
    }>
  >;
};

export function SignUpSmall({
  showPassword,
  setShowPassword,
  setIsLogin,
  signUpState,
  setSignUpState,
}: SignUpSmallProp) {
  const { signUp } = UserAuth();

  const handleSubmit = async () => {
    try {
      setSignUpState({
        ...signUpState,
        loading: true,
      });
      const result = await signUp(signUpState.email, signUpState.password);
      if (result.success) {
        setSignUpState({
          ...signUpState,
          loading: false,
        });
        alert("Sign up successful, proceed to login");
        return;
      }
      setSignUpState({
        ...signUpState,
        loading: false,
      });
      alert(result.errorMessage);
    } catch (e) {
      console.error(e);
    } finally{
      setSignUpState({
        ...signUpState,
        loading: false,
        password: "",
        email: "",
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setSignUpState({
      ...signUpState,
      [e.target.name]: e.target.value,
    });
  };

  return (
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
          <label
            htmlFor="signup-email"
            className="block text-sm font-medium text-gray-200"
          >
            Email Address
          </label>
          <input
            id="signup-email"
            name="email"
            value={signUpState.email}
            onChange={handleInputChange}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white/20 transition-all duration-200"
          />
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label
            htmlFor="signup-password"
            className="block text-sm font-medium text-gray-200"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              value={signUpState.password}
              name="password"
              onChange={handleInputChange}
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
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
        <button
          className="w-full py-3 mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105"
          onClick={signUpState.loading ? () => {} : handleSubmit}
        >
          {signUpState.loading ? "Loading..." : "Create Account"}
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
  );
}
