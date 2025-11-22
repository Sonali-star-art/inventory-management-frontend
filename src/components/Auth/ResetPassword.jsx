// src/components/Auth/ResetPassword.jsx
import React, { useState } from "react";
import { getUsers, saveUser } from "./authUtils";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [pass, setPass] = useState("");
  const [cPass, setCPass] = useState("");
  const navigate = useNavigate();

  const handleReset = () => {
    const email = localStorage.getItem("resetEmail");
    let users = getUsers();

    users = users.map((u) =>
      u.email === email ? { ...u, password: pass } : u
    );

    saveUser(users);
    alert("Password Reset Successful!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#0f203b] flex items-center justify-center">
      <div className="bg-[#0b1533] p-10 rounded-2xl w-[400px] text-white">
        <h2 className="text-3xl font-bold text-cyan-300 mb-4">Reset Password</h2>

        <input
          className="w-full p-3 rounded-lg bg-[#0d1228]"
          type="password"
          placeholder="New password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <input
          className="w-full p-3 rounded-lg bg-[#0d1228] mt-4"
          type="password"
          placeholder="Confirm new password"
          value={cPass}
          onChange={(e) => setCPass(e.target.value)}
        />

        <button
          className="w-full mt-5 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500"
          onClick={handleReset}
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}
