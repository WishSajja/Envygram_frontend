import { UilEye, UilEyeSlash } from "@iconscout/react-unicons";
import { useState } from "react";
import "./LoginForm.css";

interface LoginFormProps {
  onSignUpClick?: () => void;
}

const LoginForm = ({ onSignUpClick }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-card">
      <form className="login-form">
        <h3>Log In</h3>

        <input
          type="text"
          placeholder="Username"
          className="login-input"
          name="username"
          autoComplete="username"
          required
        />

        <div className="login-password">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="login-input"
            name="password"
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            className="login-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <UilEyeSlash /> : <UilEye />}
          </button>
        </div>

        <div className="login-footer">
          <span className="login-signup">
            Don't have an account?{" "}
            <button
              type="button"
              className="login-link"
              onClick={onSignUpClick}
            >
              Sign up
            </button>
          </span>

          <button type="submit" className="login-button">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
