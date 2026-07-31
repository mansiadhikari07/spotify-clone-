import React, { useEffect } from "react";
import "./Google.css";

export default function Google() {
  const handleCredentialLogin = (response) => {
    console.log("Response Token:", response);
  };

  useEffect(() => {

    google.accounts.id.initialize({
      client_id:
        "143628399356-al9mdi422l1hpn6ms7acnhahd8a0qgkp.apps.googleusercontent.com",
      callback: handleCredentialLogin,
    });

    google.accounts.id.renderButton(
      document.getElementById("googleSignInDiv"),
      {
        theme: "outline",
        size: "large",
        width: 300,
      },
    );
  }, []);

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">Continue with Google</p>

        <div className="google-btn-container">
          <div id="googleSignInDiv"></div>
        </div>
      </div>
    </div>
  );
}
