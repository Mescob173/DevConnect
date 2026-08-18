import { useState } from "react";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("login");

  return (
    <div className="app">
      <h1>DevConnect</h1>

      {screen === "login" && (
        <div className="card">
          <h2>Login</h2>

          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />

          <button>Login</button>

          <p>
            Don't have an account?{" "}
            <button className="link-button" onClick={() => setScreen("register")}>
              Register
            </button>
          </p>
        </div>
      )}

      {screen === "register" && (
        <div className="card">
          <h2>Register</h2>

          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Repeat Password" />

          <label>
            <input type="checkbox" />
            I agree to the Terms and Conditions
          </label>

          <button>Register</button>

          <p>
            Already have an account?{" "}
            <button className="link-button" onClick={() => setScreen("login")}>
              Login
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;