import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Signup({ switchToLogin }) {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto">
      <h2
        className="text-3xl font-bold text-center mb-6"
        style={{ color: "#2563EB" }}
      >
        Sign Up
      </h2>

      <form className="space-y-5">
        <div>
          <label className="block text-sm mb-1" style={{ color: "#2563EB" }}>
            Name
          </label>
          <input
            type="text"
            className="w-full p-3 border rounded-lg"
            style={{ borderColor: "#2563EB" }}
          />
        </div>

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
            type={showPass ? "text" : "password"}
            className="w-full p-3 border rounded-lg pr-10"
            style={{ borderColor: "#2563EB" }}
          />

          <div
            className="absolute right-3 top-11 cursor-pointer"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
        </div>

        <div className="relative">
          <label className="block text-sm mb-1" style={{ color: "#2563EB" }}>
            Confirm Password
          </label>

          <input
            type={showConfirm ? "text" : "password"}
            className="w-full p-3 border rounded-lg pr-10"
            style={{ borderColor: "#2563EB" }}
          />

          <div
            className="absolute right-3 top-11 cursor-pointer"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
        </div>

        <button
          className="w-full py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#2563EB" }}
        >
          Create Account
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            onClick={switchToLogin}
            className="cursor-pointer font-semibold"
            style={{ color: "#2563EB" }}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
