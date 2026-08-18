import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    if (screen === "dashboard") {
      loadCategories();
    }
  }, [screen]);

  const loadCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Could not load categories.");
    }
  };

  const handleRegister = async () => {
    setMessage("");

    if (!username || !password || !repeatPassword) {
      setMessage("All fields are required.");
      return;
    }

    if (password.length < 8 || !/\d/.test(password)) {
      setMessage("Password must be at least 8 characters and contain a number.");
      return;
    }

    if (password !== repeatPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!agree) {
      setMessage("You must agree to the Terms and Conditions.");
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setMessage("Registration successful. You can now log in.");
      setScreen("login");
      setPassword("");
      setRepeatPassword("");
      setAgree(false);
    } catch {
      setMessage("Could not connect to the server.");
    }
  };

  const handleLogin = async () => {
    setMessage("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setLoggedInUser(data.username);
      setScreen("dashboard");
    } catch {
      setMessage("Could not connect to the server.");
    }
  };

  const handleLogout = () => {
    setScreen("login");
    setLoggedInUser("");
    setUsername("");
    setPassword("");
    setSelectedCategory(null);
    setMessage("");
  };

  if (screen === "dashboard") {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <h1>DevConnect</h1>

          <div>
            <span>Welcome, {loggedInUser}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <div className="dashboard-body">
          <aside className="sidebar">
            <h3>Categories</h3>

            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => setSelectedCategory(category)}
              >
                {category.name}
              </button>
            ))}
          </aside>

          <main className="content">
            {!selectedCategory ? (
              <h2>Select a category to view its questions.</h2>
            ) : (
              <>
                <h2>{selectedCategory.name}</h2>
                <p>Questions for {selectedCategory.name} will appear here.</p>
              </>
            )}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <h1>DevConnect</h1>

      {screen === "login" && (
        <div className="card">
          <h2>Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setMessage("");
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setMessage("");
            }}
          />

          <button onClick={handleLogin}>Login</button>

          {message && <p className="message">{message}</p>}

          <p>
            Don't have an account?{" "}
            <button
              className="link-button"
              onClick={() => {
                setScreen("register");
                setMessage("");
              }}
            >
              Register
            </button>
          </p>
        </div>
      )}

      {screen === "register" && (
        <div className="card">
          <h2>Register</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setMessage("");
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setMessage("");
            }}
          />

          <input
            type="password"
            placeholder="Repeat Password"
            value={repeatPassword}
            onChange={(e) => {
              setRepeatPassword(e.target.value);
              setMessage("");
            }}
          />

          <label>
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            I agree to the Terms and Conditions
          </label>

          <button onClick={handleRegister}>Register</button>

          {message && <p className="message">{message}</p>}

          <p>
            Already have an account?{" "}
            <button
              className="link-button"
              onClick={() => {
                setScreen("login");
                setMessage("");
              }}
            >
              Login
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;