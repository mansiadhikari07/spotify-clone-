import React, { useEffect } from "react";
import "./Facebook.css";

export default function Facebook() {
  useEffect(() => {
    window.fbAsyncInit = function () {
      window.FB.init({
        appId: "1088597931155576", // Apna App ID
        cookie: true,
        xfbml: true,
        version: "v23.0",
      });
    };

    (function (d, s, id) {
      let js,
        fjs = d.getElementsByTagName(s)[0];

      if (d.getElementById(id)) return;

      js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";

      fjs.parentNode.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, []);

  const handleFacebookLogin = () => {
    window.FB.login(
      function (response) {
        if (response.authResponse) {
          console.log("Login Success");
          console.log(response);

          window.FB.api("/me", { fields: "id,name,email,picture" }, function (user) {
            console.log("User Data:", user);
          });
        } else {
          console.log("Login Cancelled");
        }
      },
      {
        scope: "public_profile,email",
      }
    );
  };

  return (
    <div className="facebook-container">
      <h2>Continue with Facebook</h2>

      <button className="facebook-btn" onClick={handleFacebookLogin}>
        Continue with Facebook
      </button>
    </div>
  );
}

// npm i @greatsumini/react-facebook-login --force 