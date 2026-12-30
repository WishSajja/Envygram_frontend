import { UilEye, UilEyeSlash } from "@iconscout/react-unicons";
import { useContext, useState } from "react";
import "./SignUpForm.css";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerUser } from "../../services/authService";
import { setTokens } from "../../services/authTokens";
import { Link, useNavigate } from "react-router";
import Logo from "../../img/logo.png";
import { UserContext } from "../../context/usercontext";
import "../Auth/Auth.css";

export const registerSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),

    firstName: z.string().min(2, "First name is required"),

    lastName: z.string().min(2, "Last name is required"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/[a-z]/, "Password must contain a lowercase letter"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

const SignUpForm = () => {
  const { setloggedInUserData } = useContext(UserContext);
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsSubmitting(true);
      const result = await registerUser(data);

      // Save the tokens
      setTokens(result.accessToken, result.refreshToken);
      setloggedInUserData(result.user);
      navigate("/", { replace: true });
      console.log("Registration successful!");
      setIsSubmitting(false);

      // Continue into the application
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <div className="Auth">
      <div className="a-left">
        <img src={Logo} alt="" />
      </div>
      <div className="webName">
        <h1>Envygram</h1>
        <h6>Bringing you closer to the people and things you love</h6>
      </div>
      <div className="signup-card">
        <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
          <h3>Sign Up</h3>

          <div className="signup-row">
            <input
              type="text"
              placeholder="First Name"
              className="signup-input"
              {...register("firstName")}
              autoComplete="given-name"
              required
            />
            {errors.firstName && (
              <p className="text-danger">{errors.firstName.message}</p>
            )}
            <input
              type="text"
              placeholder="Last Name"
              className="signup-input"
              {...register("lastName")}
              autoComplete="family-name"
              required
            />
            {errors.lastName && (
              <p className="text-danger">{errors.lastName.message}</p>
            )}
          </div>

          <input
            type="text"
            placeholder="Username"
            className="signup-input"
            {...register("username")}
            autoComplete="username"
            required
          />
          {errors.username && (
            <p className="text-danger">{errors.username.message}</p>
          )}
          <div className="signup-password">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="signup-input"
              {...register("password")}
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
            {...register("confirmPassword")}
            autoComplete="new-password"
            required
          />
          {errors.confirmPassword && (
            <p className="text-danger">{errors.confirmPassword.message}</p>
          )}

          <button
            type="submit"
            className="signup-button"
            disabled={isSubmitting}
          >
            Sign Up
          </button>

          <span className="signup-login">
            Already have an account?{" "}
            <button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                textDecoration: isHovered ? "underline" : "none",
              }}
              type="button"
              onClick={() => console.log("Navigate to login")}
            >
              <Link to="/login">Log in!</Link>
            </button>
          </span>
        </form>
      </div>
    </div>
  );
};

export default SignUpForm;
