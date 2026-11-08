import { UilEye } from "@iconscout/react-unicons";
import { UilEyeSlash } from "@iconscout/react-unicons";
import { useState } from "react";

const LoginForm = () => {
  const [showpassword, setShowpassword] = useState(false);
  return (
    <>
      <div className="a-right">
        <form className="infoForm authForm">
          <h3 style={{ textAlign: "center" }}>Log In</h3>
          <div style={{ width: "100%" }}>
            <input
              type="text"
              placeholder="Username"
              className="infoInput"
              name="username"
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "5px",
              backgroundColor: "var(--inputColor)",
              borderRadius: "8px",
            }}
          >
            <input
              type={!showpassword ? "password" : "text"}
              className="infoInput"
              placeholder="Password"
              name="password"
            />
            <div
              onClick={() => {
                setShowpassword(!showpassword);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {!showpassword ? <UilEye /> : <UilEyeSlash />}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "12px" }}>
              Don't have an account Sign up
            </span>
            <button
              className="button"
              style={{ width: "5.5rem", height: "2.5rem" }}
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
