import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const token = await loginUser(email, password);
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-icon">
          <span className="icon-box">L</span>
        </div>
        <h1 className="login-title">Welcome to LibraryMS</h1>
        <p className="login-subtitle">Sign in to continue to your account</p>

        <div className="login-form">
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          <Button className="login-btn" onClick={handleLogin}>
            Login
          </Button>
        </div>

        <div className="login-footer">
          Don’t have an account? <a href="#" className="register-link">Register</a>
        </div>
      </div>
    </div>
  );
}