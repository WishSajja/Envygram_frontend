import "./ProfileCard.css";
import Cover from "../../img/cover.jpg";
import Profile from "../../img/profileImg.jpg";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/usercontext";
import { getFollowCounts } from "../../hooks/useFollowers";
import { getPostCount } from "../../hooks/usePosts";
import { useNavigate } from "react-router";

const ProfileCard = () => {
  const {
    loggedInUserData,
    refreshKey,
    followersCount,
    setFollowersCount,
    followingCount,
    setFollowingCount,
  } = useContext(UserContext);

  const navigate = useNavigate();

  const [postsCount, setPostsCount] = useState(0);

  useEffect(() => {
    const fetchFollowersCount = async () => {
      try {
        const { followersCount, followingCount } = await getFollowCounts(
          loggedInUserData?.id,
        );
        const postsCount = await getPostCount();
        setFollowersCount(followersCount);
        setFollowingCount(followingCount);
        setPostsCount(postsCount);
      } catch (error) {
        console.error("Failed to fetch followers count:", error);
      }
    };

    fetchFollowersCount();
  }, [loggedInUserData?.id, refreshKey]);

  return (
    <>
      <div className="ProfileCard">
        <div className="ProflieImages">
          <img src={loggedInUserData?.coverPicture || Cover} alt="" />
          <img src={loggedInUserData?.profilePicture || Profile} alt="" />
        </div>
        <div className="ProfileName">
          <span>
            {loggedInUserData?.firstName} {loggedInUserData?.lastName}
          </span>
          <span>{loggedInUserData.occupation ?? ""}</span>
        </div>

        <div className="FollowStatus">
          <hr />
          <div>
            <div className="follow">
              <span>{followingCount ?? 0}</span>
              <span>Following</span>
            </div>
            <div className="vertical-line"></div>
            <div className="follow">
              <span>{followersCount ?? 0}</span>
              <span>Followers</span>
            </div>

            <div className="vertical-line"></div>
            <div className="follow">
              <span>{postsCount ?? 0}</span>
              <span>Posts</span>
            </div>
          </div>
          <hr />
        </div>
        <span onClick={() => navigate("/profile")}>My Profile</span>
      </div>
    </>
  );
};

export default ProfileCard;
