import PostSide from "../../Components/PostSide/PostSide";
import Profileside from "../../Components/Profile/ProfileSide";
import RightSide from "../../Components/RightSide/RightSide";
import "./Home.css";

const Home = () => {
  return (
    <>
      <div className="Home">
        <div className="Profileside">
          <Profileside />
        </div>
        <div className="PostSide">
          <PostSide />
        </div>
        <div className="RightSide">
          <RightSide />
        </div>
      </div>
    </>
  );
};
export default Home;
