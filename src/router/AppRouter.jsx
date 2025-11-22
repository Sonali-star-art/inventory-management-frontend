import React from "react";
import { Routes, Route } from "react-router-dom";

import AuthPage from "../components/Auth/AuthPage";
import OTPVerification from "../components/Auth/OTPVerification";
import ResetPassword from "../components/Auth/ResetPassword";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/verify-otp" element={<OTPVerification />} />
      <Route path="/reset-password" element={<ResetPassword />} />
    </Routes>
  );
}
