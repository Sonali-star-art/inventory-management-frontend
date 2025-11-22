import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OTPVerify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = () => {
    if (otp.trim().length === 6) {
      // OTP verified successfully
      navigate("/"); // 🔥 Redirect to Login (AuthPage)
    } else {
      alert("Enter valid 6-digit OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[350px] text-center border border-gray-200">
        <h2 className="text-2xl font-bold mb-3" style={{ color: "#2563EB" }}>
          Verify OTP
        </h2>

        <p className="text-gray-600 mb-4 text-sm">
          Enter the 6-digit OTP sent to your email.
        </p>

        <input
          type="text"
          maxLength="6"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 border rounded-lg text-center tracking-widest text-lg focus:outline-none"
          style={{ borderColor: "#2563EB" }}
        />

        <button
          onClick={handleVerify}
          className="w-full mt-5 py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#2563EB" }}
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}
