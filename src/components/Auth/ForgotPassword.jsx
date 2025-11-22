import React, { useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword({ closePopup }) {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSendOTP = () => {
    if (!email.trim()) {
      alert("Please enter your email!");
      return;
    }

    // After successful request → redirect to OTP page
    closePopup(); // Close popup
    navigate("/verify-otp"); // Go to OTP page
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-[360px] shadow-xl relative border border-gray-200">

        {/* Close Button */}
        <button
          onClick={closePopup}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={22} />
        </button>

        <h2
          className="text-2xl font-bold text-center mb-3"
          style={{ color: "#2563EB" }}
        >
          Forgot Password
        </h2>

        <p className="text-sm text-gray-600 text-center mb-5">
          Enter your registered email to receive OTP.
        </p>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none"
          style={{ borderColor: "#2563EB" }}
        />

        {/* Send OTP Button */}
        <button
          onClick={handleSendOTP}
          className="w-full mt-5 py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#2563EB" }}
        >
          Send OTP
        </button>
      </div>
    </div>
  );
}
