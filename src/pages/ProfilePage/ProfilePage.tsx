import { useContext, useEffect, useState } from "react";
import PostShare from "../../Components/PostShare/PostShare";
import ProfileCard from "../../Components/ProfileCard/ProfileCard";
import ProfileLeft from "../../Components/ProfileLeft/ProfileLeft";
import RightSide from "../../Components/RightSide/RightSide";
import "./ProfilePage.css";
import { UserContext } from "../../context/usercontext";
import Posts from "../../Components/Posts/Posts";
import { getpersonalPosts, type Postdata } from "../../hooks/usePosts";

const Profile = () => {
  const { loggedInUserData, setRefreshKey, refreshKey } =
    useContext(UserContext);

  const [postdata, setpostdata] = useState<Postdata[]>([]);

  // fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      if (!loggedInUserData?.id) return;

      try {
        const data = await getpersonalPosts();
        setpostdata(data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      }
    };

    fetchPosts();
  }, [loggedInUserData, refreshKey]); // Re-fetch posts when refreshKey changes
  console.log(postdata);

  const handlePostCreated = () => {
    setRefreshKey((previous: number) => previous + 1);
  };

  return (
    <>
      <div className="Profile">
        <ProfileLeft />
        <div className="ProfileCentre">
          {loggedInUserData && (
            <>
              <ProfileCard />
              <PostShare onPostCreated={handlePostCreated} />
              <Posts
                // refreshKey={refreshKey}
                onPostCreated={handlePostCreated}
                postsData={postdata}
              />
            </>
          )}
        </div>
        <div className="ProfileRight">
          <RightSide />
        </div>
      </div>
    </>
  );
};
export default Profile;
