import "./SignUpForm.css";

const SignUpForm = () => {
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
            <input
              type="number"
              placeholder="Password"
              className="infoInput"
              name="firstname"
            />
            <input
              type="number"
              placeholder="Confirm Password"
              className="infoInput"
              name="lastname"
            />
          </div>

          <div>
            <span style={{ fontSize: "12px" }}>
              Already have an account. LogIn!
            </span>
          </div>
          <button className="button infoButton" type="submit">
            Sign Up
          </button>
        </form>
      </div>
    </>
  );
};

export default SignUpForm;
