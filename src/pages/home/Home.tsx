import PostSide from "../../Components/PostSide/PostSide";
import ProfileSide from "../../Components/Profile/ProfileSide";
import RightSide from "../../Components/RightSide/RightSide";
import "./Home.css";

const Home = () => {
  return (
    <div className="Home">
      <div className="Home-left">
        <ProfileSide />
      </div>
      <div className="Home-centre">
        <PostSide />
      </div>
      <div className="Home-right">
        <RightSide />
      </div>
    </div>
  );
};

export default Home;
