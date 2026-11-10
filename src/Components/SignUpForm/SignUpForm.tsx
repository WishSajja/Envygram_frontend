import { UilEye, UilEyeSlash } from "@iconscout/react-unicons";
import { useState } from "react";
import "./SignUpForm.css";

const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="signup-card">
      <form className="signup-form">
        <h3>Sign Up</h3>

        <div className="signup-row">
          <input
            type="text"
            placeholder="First Name"
            className="signup-input"
            name="firstName"
            autoComplete="given-name"
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            className="signup-input"
            name="lastName"
            autoComplete="family-name"
            required
          />
        </div>

        <input
          type="text"
          placeholder="Username"
          className="signup-input"
          name="username"
          autoComplete="username"
          required
        />

        <div className="signup-password">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="signup-input"
            name="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <button
            type="button"
            className="signup-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <UilEye /> : <UilEyeSlash />}
          </button>
        </div>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Confirm Password"
          className="signup-input"
          name="confirmPassword"
          autoComplete="new-password"
          required
        />

        {error && <p className="signup-error">{error}</p>}

        <button type="submit" className="signup-button">
          Sign Up
        </button>

        <span className="signup-login">Already have an account? Log in!</span>
      </form>
    </div>
  );
};

export default SignUpForm;
