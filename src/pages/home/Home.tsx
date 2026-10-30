import PostSide from "../../Components/PostSide/PostSide";
import Profileside from "../../Components/Profile/ProfileSide";
import "./Home.css";

const Home = () => {
  return (
    <>
      <div className="Home">
        <Profileside />
        <PostSide />

        <div className="rightside">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi,
          molestias aspernatur tenetur autem mollitia quas delectus, esse,
          obcaecati placeat ratione amet veniam ipsa iure in neque deserunt est
          suscipit exercitationem.
        </div>
      </div>
    </>
  );
};
export default Home;
