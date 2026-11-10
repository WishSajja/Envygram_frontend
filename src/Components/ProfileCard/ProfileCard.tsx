import "./ProfileCard.css";
import Cover from "../../img/cover.jpg";
import Profile from "../../img/profileImg.jpg";

const ProfileCard = () => {
  const ProfilePage: boolean = true;
  return (
    <>
      <div className="ProfileCard">
        <div className="ProflieImages">
          <img src={Cover} alt="" />
          <img
            src={Profile}
            alt=""
            // style={{
            //   top: ProfilePage ? "10rem" : "3.2rem",
            //   width: ProfilePage ? "7.3rem" : "6rem",
            // }}
          />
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
              <span>Following</span>
            </div>
            <div className="vertical-line"></div>
            <div className="follow">
              <span>23</span>
              <span>Followers</span>
            </div>

            {ProfilePage && (
              <>
                <div className="vertical-line"></div>
                <div className="follow">
                  <span>2</span>
                  <span>Posts</span>
                </div>
              </>
            )}
          </div>
          <hr />
        </div>
        {!ProfilePage && <span>My Profile</span>}
      </div>
    </>
  );
};

export default ProfileCard;
