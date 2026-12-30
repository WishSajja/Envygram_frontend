import { UilEye, UilEyeSlash } from "@iconscout/react-unicons";
import { useContext, useState } from "react";
import "./LoginForm.css";
import z from "zod";
// import { loginUser } from "../../services/authService";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../../services/authService";
import { setTokens } from "../../services/authTokens";
import { UserContext } from "../../context/usercontext";
import { Link, useNavigate } from "react-router";
import Logo from "../../img/logo.png";
import "../Auth/Auth.css";

export const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string(),
});

export type loginFormData = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const { setloggedInUserData } = useContext(UserContext);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit } = useForm<loginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: loginFormData) => {
    try {
      const result = await loginUser(data);

      setTokens(result.accessToken, result.refreshToken);
      setloggedInUserData(result.user);

      navigate("/", { replace: true });

      console.log("Login successful!");
    } catch (error) {
      console.error("Login failed:", error);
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
      <div className="login-card">
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <h3>Log In</h3>

          <input
            type="text"
            placeholder="Username"
            className="login-input"
            {...register("username", { required: true })}
            autoComplete="username"
            required
          />

          <div className="login-password">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="login-input"
              {...register("password", { required: true })}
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
              <button type="button" className="login-link">
                <Link to="/signup">Sign up</Link>
              </button>
            </span>

            <button type="submit" className="login-button">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
