import { useState, useContext, useEffect } from "react";
import Posts from "../Posts/Posts";
import PostShare from "../PostShare/PostShare";
import "./PostSide.css";
import { UserContext } from "../../context/usercontext";
import {
  getAvailablePosts,
  type PaginatedPostsResponse,
} from "../../hooks/usePosts";

const PostSide = () => {
  const { loggedInUserData, refreshKey, setRefreshKey } =
    useContext(UserContext);

  const [postdata, setpostdata] = useState<PaginatedPostsResponse>();

  // fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      if (!loggedInUserData?.id) return;

      try {
        const data = await getAvailablePosts();
        setpostdata(data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      }
    };

    fetchPosts();
  }, [loggedInUserData, refreshKey]);
  console.log(postdata);

  const handlePostCreated = () => {
    setRefreshKey((previous: number) => previous + 1);
  };

  return (
    <div className="PostSide">
      {loggedInUserData && (
        <>
          <PostShare onPostCreated={handlePostCreated} />

          <Posts
            onPostCreated={handlePostCreated}
            postsData={postdata?.posts || []}
          />
        </>
      )}
    </div>
  );
};

export default PostSide;
