import { useState } from "react";
import { SignUpSmall } from "./SignUp/SignUpSmall";
import { SignUpLarge } from "./SignUp/SignUpLarge";
import { SignInSmall } from "./signIn/SignInSmall";
import { SignInLarge } from "./signIn/SignInLarge";

//break into components

function SignUpLoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [signUpState, setSignUpState] = useState({
    loading: false,
    email: "",
    password: "",
  });
   const [signInState, setSignInState] = useState({
    loading: false,
    email: "",
    password: "",
  });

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
          {/* Mobile View - Toggle Between Forms */}
          <div className="md:hidden">
            {isLogin ? (
              // Mobile Login Form
              <SignInSmall
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                setIsLogin={setIsLogin}
              />
            ) : (
              // Mobile Sign Up Form
              <SignUpSmall
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                setIsLogin={setIsLogin}
                signUpState={signInState}
                setSignUpState={setSignInState}
              />
            )}
          </div>

          {/* Desktop View - Both Forms with Overlay */}
          <div className="hidden md:grid grid-cols-2 gap-0">
            {/* Login Form */}

            <SignInLarge
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              setIsLogin={setIsLogin}
              signInState={signInState}
              setSignInState={setSignInState}
            />
            {/* Sign Up Form */}
            <SignUpLarge
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              setIsLogin={setIsLogin}
              signUpState={signUpState}
              setSignUpState={setSignUpState}
            />
          </div>

          {/* Overlay that covers one form - Desktop Only */}
          <div
            className={`hidden md:block absolute top-0 w-1/2 h-full bg-black/40 border-l bg-cover bg-center bg-no-repeat border-white/10 transition-all duration-700 ease-in-out ${
              isLogin ? "left-1/2" : "left-0"
            }`}
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop")',
            }}
          />
        </div>

        {/* Footer text */}
        <p className="text-center text-gray-400 text-xs mt-6 bg-black p-8">
          © 2024 MovieWorld. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default SignUpLoginPage;
