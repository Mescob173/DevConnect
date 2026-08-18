import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://devconnect-api-bbqe.onrender.com";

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

  const [questions, setQuestions] = useState([]);
  const [questionTitle, setQuestionTitle] = useState("");
  const [questionContent, setQuestionContent] = useState("");

  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answerContent, setAnswerContent] = useState("");

  const [forumMessage, setForumMessage] = useState("");

  useEffect(() => {
    if (screen === "dashboard") {
      loadCategories();
    }
  }, [screen]);

  const loadCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`);
      const data = await response.json();
      setCategories(data);
    } catch {
      setForumMessage("Could not load categories.");
    }
  };

  const loadQuestions = async (category) => {
    setSelectedCategory(category);
    setSelectedQuestion(null);
    setForumMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/questions/${category._id}`
      );

      const data = await response.json();

      if (!response.ok) {
        setForumMessage(data.message || "Could not load questions.");
        return;
      }

      setQuestions(data);
    } catch {
      setForumMessage("Could not load questions.");
    }
  };

  const loadAnswers = async (question) => {
    setSelectedQuestion(question);
    setForumMessage("");

    try {
      const response = await fetch(
        `${API_URL}/api/answers/${question._id}`
      );

      const data = await response.json();

      if (!response.ok) {
        setForumMessage(data.message || "Could not load answers.");
        return;
      }

      setAnswers(data);
    } catch {
      setForumMessage("Could not load answers.");
    }
  };

  const handleRegister = async () => {
    setMessage("");

    if (!username || !password || !repeatPassword) {
      setMessage("All fields are required.");
      return;
    }

    if (password.length < 8 || !/\d/.test(password)) {
      setMessage(
        "Password must be at least 8 characters and contain a number."
      );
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
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed.");
        return;
      }

      setScreen("login");
      setMessage("Registration successful. You can now log in.");
      setPassword("");
      setRepeatPassword("");
      setAgree(false);
    } catch {
      setMessage("Could not connect to the server.");
    }
  };

  const handleLogin = async () => {
    setMessage("");

    if (!username || !password) {
      setMessage("Enter your username and password.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      setLoggedInUser(data.username);
      setScreen("dashboard");
      setMessage("");
    } catch {
      setMessage("Could not connect to the server.");
    }
  };

  const handlePostQuestion = async () => {
    setForumMessage("");

    if (!questionTitle.trim() || !questionContent.trim()) {
      setForumMessage("Enter a title and question.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/questions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: questionTitle,
          content: questionContent,
          category: selectedCategory._id,
          username: loggedInUser,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setForumMessage(data.message || "Could not post question.");
        return;
      }

      setQuestionTitle("");
      setQuestionContent("");

      await loadQuestions(selectedCategory);
      setForumMessage("Question posted successfully!");
    } catch {
      setForumMessage("Could not post question.");
    }
  };

  const handlePostAnswer = async () => {
    setForumMessage("");

    if (!answerContent.trim()) {
      setForumMessage("Enter an answer.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/answers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: answerContent,
          question: selectedQuestion._id,
          username: loggedInUser,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setForumMessage(data.message || "Could not post answer.");
        return;
      }

      setAnswerContent("");

      await loadAnswers(selectedQuestion);
      setForumMessage("Answer posted successfully!");
    } catch {
      setForumMessage("Could not post answer.");
    }
  };

  const handleLogout = () => {
    setScreen("login");
    setLoggedInUser("");
    setUsername("");
    setPassword("");
    setSelectedCategory(null);
    setSelectedQuestion(null);
    setQuestions([]);
    setAnswers([]);
    setForumMessage("");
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
                onClick={() => loadQuestions(category)}
              >
                {category.name}
              </button>
            ))}
          </aside>

          <main className="content">
            {forumMessage && (
              <p className="message">{forumMessage}</p>
            )}

            {!selectedCategory && (
              <>
                <h2>Welcome to DevConnect</h2>
                <p>
                  Select a category to view questions and join the
                  discussion.
                </p>
              </>
            )}

            {selectedCategory && !selectedQuestion && (
              <>
                <h2>{selectedCategory.name}</h2>

                <div className="question-form">
                  <h3>Ask a Question</h3>

                  <input
                    type="text"
                    placeholder="Question title"
                    value={questionTitle}
                    onChange={(e) =>
                      setQuestionTitle(e.target.value)
                    }
                  />

                  <textarea
                    placeholder="Describe your question"
                    value={questionContent}
                    onChange={(e) =>
                      setQuestionContent(e.target.value)
                    }
                  />

                  <button onClick={handlePostQuestion}>
                    Post Question
                  </button>
                </div>

                <h3>Questions</h3>

                {questions.length === 0 ? (
                  <p>No questions yet. Be the first to ask!</p>
                ) : (
                  questions.map((question) => (
                    <div
                      key={question._id}
                      className="question-card"
                      onClick={() => loadAnswers(question)}
                    >
                      <h3>{question.title}</h3>
                      <p>{question.content}</p>

                      <small>
                        Asked by{" "}
                        {question.user?.username || "User"}
                      </small>
                    </div>
                  ))
                )}
              </>
            )}

            {selectedQuestion && (
              <>
                <button
                  className="back-button"
                  onClick={() => {
                    setSelectedQuestion(null);
                    loadQuestions(selectedCategory);
                  }}
                >
                  ← Back to Questions
                </button>

                <div className="selected-question">
                  <h2>{selectedQuestion.title}</h2>
                  <p>{selectedQuestion.content}</p>

                  <small>
                    Asked by{" "}
                    {selectedQuestion.user?.username || "User"}
                  </small>
                </div>

                <h3>Answers</h3>

                {answers.length === 0 ? (
                  <p>No answers yet. Be the first to answer!</p>
                ) : (
                  answers.map((answer) => (
                    <div
                      key={answer._id}
                      className="answer-card"
                    >
                      <p>{answer.content}</p>

                      <small>
                        Answered by{" "}
                        {answer.user?.username || "User"}
                      </small>
                    </div>
                  ))
                )}

                <div className="answer-form">
                  <textarea
                    placeholder="Write your answer"
                    value={answerContent}
                    onChange={(e) =>
                      setAnswerContent(e.target.value)
                    }
                  />

                  <button onClick={handlePostAnswer}>
                    Post Answer
                  </button>
                </div>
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
            />{" "}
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