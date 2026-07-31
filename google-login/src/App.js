import { GoogleLogin } from "@react-oauth/google";

function App() {
  return (
    <div>
      <h2>Google Login</h2>

      <GoogleLogin
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </div>
  );
}

export default App;