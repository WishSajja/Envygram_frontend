import "./Posts.css";
import { PostsData } from "../../Data/PostData";
import Post from "../Post/Post";

const Posts = () => {
  return (
    <>
      <div className="Posts">
        {PostsData.map((post, index) => (
          <Post Data={post} key={index} />
        ))}
      </div>
    </>
  );
};
export default Posts;
