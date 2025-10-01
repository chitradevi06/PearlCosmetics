import { useState } from "react";
import "../pages/Login.css";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome back, ${email}`);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <img src="/pearl.png" alt="Pearl Logo" />
        </div>

        {/* Title */}
        <h2>Welcome back</h2>
        <p className="subtitle">Please enter your details to sign in.</p>

        {/* Social Login Buttons */}
        <div className="social-login">
          <button className="social-btn apple"></button>
          <button className="social-btn google">G</button>
          <button className="social-btn twitter">T</button>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="Enter your email..." 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />

          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter your password..." 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot">Forgot password?</a>
          </div>

          <button type="submit" className="signin-btn">Sign in</button>
        </form>

        <p className="signup-text">
          Don’t have an account yet? <a href="#">Sign Up</a>
        </p>
      </div>
    </div>
  );
}
