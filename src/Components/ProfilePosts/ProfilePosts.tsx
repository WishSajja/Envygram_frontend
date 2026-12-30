import { UserContext } from "../../context/usercontext";
import Post from "../Post/Post";
import { getpersonalPosts, type Postdata } from "../../hooks/usePosts";
import { useContext, useEffect, useState } from "react";

interface PostshareProps {
  refreshKey: number;
  onPostCreated: () => void; // Optional callback function
}

const ProfilePosts = ({ refreshKey, onPostCreated }: PostshareProps) => {
  const { loggedInUserData } = useContext(UserContext);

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
  return (
    <>
      <div className="Posts">
        {postdata.map((post) => (
          <Post Data={post} key={post.id} onPostCreated={onPostCreated} />
        ))}
      </div>
    </>
  );
};
export default ProfilePosts;
