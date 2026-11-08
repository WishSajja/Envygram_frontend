import "./SignUpForm.css";
import { UilEye } from "@iconscout/react-unicons";
import { UilEyeSlash } from "@iconscout/react-unicons";
import { useState } from "react";

const SignUpForm = () => {
  const [showpassword, setShowpassword] = useState(false);
  return (
    <>
      <div className="SignUpForm">
        <form action="" className="infoform authForm">
          <h3>Sign Up</h3>
          <div>
            <input
              type="text"
              placeholder="First Name"
              className="infoInput"
              name="firstname"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="infoInput"
              name="lastname"
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="UserName"
              className="infoInput"
              name="username"
            />
          </div>

          <div>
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
                placeholder="Password"
                className="infoInput"
                name="Password"
                autoComplete="new-password"
                required
              />
              <div
                onClick={() => setShowpassword(!showpassword)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {!showpassword ? <UilEye /> : <UilEyeSlash />}
              </div>
            </div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="infoInput"
              name="ConfirmPassword"
              autoComplete="new-password"
              required
            />
          </div>

          <button className="button infoButton" type="submit">
            Sign Up
          </button>
          <div>
            <span style={{ fontSize: "12px", marginTop: "0" }}>
              Already have an account? Log in!
            </span>
          </div>
        </form>
      </div>
    </>
  );
};

export default SignUpForm;
