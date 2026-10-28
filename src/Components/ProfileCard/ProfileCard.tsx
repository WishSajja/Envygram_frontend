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
        <div className="ProfilName">
          <span>Wish Sajja</span>
          <span>Senoir backend Engineer</span>
        </div>

        <div className="FollowStatus">
          <hr />
          <div className="FollowStats">
            <div className="follow">
              <span>340069</span>
              <span>Followers</span>
            </div>
            <div className="vertical-line"></div>
            <div className="following"></div>

            <div className="following">
              <span>23</span>
              <span>Following</span>
            </div>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
};

export default ProfileCard;
