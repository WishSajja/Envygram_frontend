import "./Profileside.css";
import LogoSearch from "../LogoSearch/LogoSearch";
import ProfileCard from "../ProfileCard/ProfileCard";
import FollowersCard from "../FollowersCard/FollowersCard";

const Profileside = () => {
  return (
    <>
      <div className="Profileside">
        <LogoSearch />
        <ProfileCard />
        <FollowersCard />
      </div>
    </>
  );
};
export default Profileside;
