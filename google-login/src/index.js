import React from "react";
import ReactDOM from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <GoogleOAuthProvider clientId="143628399356-al9mdi422l1hpn6ms7acnhahd8a0qgkp.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);