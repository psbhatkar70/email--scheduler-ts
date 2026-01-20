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
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <h2>Sign up</h2>

      <button
        onClick={handleGoogleSignup}
        style={{
          padding: "10px 16px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Sign up with Google
      </button>
    </div>
  );
};

export default Signup;
