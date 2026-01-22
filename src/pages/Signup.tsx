import React from "react";
import { supabase } from "../supabaseclient"; // adjust path if needed

const Signup: React.FC = () => {
  const handleGoogleSignup = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:5173/auth/callback", // change in prod
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
          },
      },
    });

     if (error || !data) {
      console.error("Google signup error:");
    }
  
   
  };

 return (
  <div
    style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f9",
      fontFamily: "Inter, Arial, sans-serif",
      padding: "16px",
      boxSizing: "border-box",
    }}
  >
    {/* Card Container */}
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "40px 32px",
        borderRadius: "12px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
        textAlign: "center",
        maxWidth: "360px",
        width: "100%",
      }}
    >
      <h2
        style={{
          fontSize: "24px",
          fontWeight: 600,
          marginBottom: "32px",
          color: "#111827",
        }}
      >
        Sign up
      </h2>

      <button
        onClick={handleGoogleSignup}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          padding: "10px 16px",
          fontSize: "16px",
          fontWeight: 500,
          cursor: "pointer",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          transition: "background-color 0.2s ease, transform 0.1s ease",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = "#f3f4f6";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = "#ffffff";
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = "scale(0.97)";
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <img
          src="https://developers.google.com/identity/images/g-logo.png"
          alt="Google"
          style={{ width: "20px", height: "20px" }}
        />
        Sign up with Google
      </button>
    </div>
  </div>
);

};

export default Signup;
