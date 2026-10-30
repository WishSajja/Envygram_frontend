import "./ProfileCard.css";
import Cover from "../../img/cover.jpg";
import Profile from "../../img/profileImg.jpg";

const ProfileCard = () => {
  return (
    <>
      <div className="ProfileCard">
        <div className="ProflieImages">
          <img src={Cover} alt="" />
          <img src={Profile} alt="" />
        </div>
        <div className="ProfileName">
          <span>Wish Sajja</span>
          <span>Senoir backend Engineer</span>
        </div>

        <div className="FollowStatus">
          <hr />
          <div>
            <div className="follow">
              <span>340069</span>
              <span>Followers</span>
            </div>
            <div className="vertical-line"></div>
            <div className="follow">
              <span>23</span>
              <span>Following</span>
            </div>
          </div>
          <hr />
        </div>

        <span>My Profile</span>
      </div>
    </>
  );
};

export default ProfileCard;
