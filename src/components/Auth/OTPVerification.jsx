import React, { useState } from "react";
import { X } from "lucide-react";

export default function OTPVerification({ email, closeOTP }) {
  const [otp, setOtp] = useState("");

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 w-[360px] rounded-2xl shadow-xl relative">

        <button
          onClick={closeOTP}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl text-center font-bold mb-3" style={{ color: "#2563EB" }}>
          Enter OTP
        </h2>

        <p className="text-sm text-gray-600 text-center mb-5">
          A 6-digit OTP has been sent to <br />
          <span className="font-semibold text-black">{email}</span>
        </p>

        <input
          type="text"
          maxLength={6}
          className="w-full p-3 border rounded-lg text-center text-xl tracking-widest"
          placeholder="••••••"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          style={{ borderColor: "#2563EB" }}
        />

        <button
          className="w-full mt-5 py-3 rounded-lg text-white font-semibold"
          style={{ backgroundColor: "#2563EB" }}
          onClick={() => alert("OTP Verified!")}
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}
