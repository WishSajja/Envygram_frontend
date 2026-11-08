import "./Auth.css";
import Logo from "../../img/logo.png";
import SignUpForm from "../../Components/SignUpForm/SignUpForm";
import LoginForm from "../../Components/LoginForm/LoginForm";
const Auth = () => {
  return (
    <>
      <div className="Auth">
        <div className="a-left">
          <img src={Logo} alt="" />
        </div>
        <div className="webName">
          <h1>Envygram</h1>
          <h6>Bringing you closer to the people and things you love</h6>
        </div>
        {/* <SignUpForm /> */}
        <LoginForm />
      </div>
    </>
  );
};

export default Auth;
