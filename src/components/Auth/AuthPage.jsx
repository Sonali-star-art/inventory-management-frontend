// AuthPage.jsx
import React, { useState } from "react";

// Temporary dummy components for debugging
function Login({ switchToSignup, switchToForgot }) {
  return (
    <div style={{ border: "1px solid blue", padding: "20px" }}>
      <h2>Login Form</h2>
      <button onClick={switchToSignup}>Go to Signup</button>
      <button onClick={switchToForgot}>Forgot Password</button>
    </div>
  );
}

function Signup({ switchToLogin }) {
  return (
    <div style={{ border: "1px solid green", padding: "20px" }}>
      <h2>Signup Form</h2>
      <button onClick={switchToLogin}>Go to Login</button>
    </div>
  );
}

function ForgotPassword({ closePopup }) {
  return (
    <div style={{ border: "1px solid red", padding: "20px", background: "#eee" }}>
      <h2>Forgot Password</h2>
      <button onClick={closePopup}>Close</button>
    </div>
  );
}

// Main AuthPage
export default function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [showForgot, setShowForgot] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#fff" }}>
      
      {/* Forgot Password Popup */}
      {showForgot && <ForgotPassword closePopup={() => setShowForgot(false)} />}

      {/* Main Container */}
      <div style={{ display: "flex", border: "1px solid #ccc", padding: "20px", borderRadius: "20px" }}>
        {/* Left Panel */}
        <div style={{ width: "300px", marginRight: "20px", background: "#4f46e5", color: "#fff", padding: "20px", borderRadius: "10px" }}>
          <h1>{isSignIn ? "Welcome Back!" : "Join Us!"}</h1>
          <p>{isSignIn ? "Login to continue." : "Signup to start."}</p>
          <button onClick={() => setIsSignIn(true)}>Sign In</button>
          <button onClick={() => setIsSignIn(false)}>Sign Up</button>
        </div>

        {/* Right Panel */}
        <div style={{ width: "300px" }}>
          {isSignIn ? (
            <Login switchToSignup={() => setIsSignIn(false)} switchToForgot={() => setShowForgot(true)} />
          ) : (
            <Signup switchToLogin={() => setIsSignIn(true)} />
          )}
        </div>
      </div>
    </div>
  );
}
