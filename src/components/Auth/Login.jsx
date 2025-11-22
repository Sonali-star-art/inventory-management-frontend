import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Login({ switchToSignup, switchToForgot }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto">
      <h2
        className="text-3xl font-bold text-center mb-6"
        style={{ color: "#2563EB" }}
      >
        Login
      </h2>

      <form className="space-y-5">
        {/* Email */}
        <div>
          <label className="block text-sm mb-1" style={{ color: "#2563EB" }}>
            Email
          </label>
          <input
            type="email"
            className="w-full p-3 border rounded-lg"
            style={{ borderColor: "#2563EB" }}
          />
        </div>

        {/* Password */}
        <div className="relative">
          <label className="block text-sm mb-1" style={{ color: "#2563EB" }}>
            Password
          </label>

          <input
            type={showPassword ? "text" : "password"}
            className="w-full p-3 border rounded-lg pr-10"
            style={{ borderColor: "#2563EB" }}
          />

          <div
            className="absolute right-3 top-11 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
        </div>

        <p
          onClick={switchToForgot}
          className="text-right text-sm cursor-pointer font-semibold"
          style={{ color: "#2563EB" }}
        >
          Forgot Password?
        </p>

        <button
          className="w-full py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#2563EB" }}
        >
          Login
        </button>

        <p className="text-center mt-4">
          New here?{" "}
          <span
            onClick={switchToSignup}
            className="cursor-pointer font-semibold"
            style={{ color: "#2563EB" }}
          >
            Create an account
          </span>
        </p>
      </form>
    </div>
  );
}
