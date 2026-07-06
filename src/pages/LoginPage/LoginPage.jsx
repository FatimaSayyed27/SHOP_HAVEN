import { useState } from "react";
import "./LoginPage.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with:", email, password);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <header className="login-header">
          <h1>SHOP HAVEN</h1>
          <p>Welcome back. Please login to your account.</p>
        </header>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-submit-btn">
            LOGIN
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account? <span className="sign-up-link">Sign Up</span>
          </p>
          <p className="forgot-password">Forgot Password?</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
