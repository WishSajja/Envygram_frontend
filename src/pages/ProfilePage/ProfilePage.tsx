import Posts from "../../Components/Posts/Posts";
import PostShare from "../../Components/PostShare/PostShare";
import ProfileCard from "../../Components/ProfileCard/ProfileCard";
import ProfileLeft from "../../Components/ProfileLeft/ProfileLeft";
import RightSide from "../../Components/RightSide/RightSide";
import "./ProfilePage.css";

const Profile = () => {
  return (
    <>
      <div className="Profile">
        <ProfileLeft />
        <div className="ProfileCentre">
          <ProfileCard />
          <PostShare />
          <Posts />
        </div>
        <div className="ProfileRight">
          <RightSide />
        </div>
      </div>
    </>
  );
};
export default Profile;
