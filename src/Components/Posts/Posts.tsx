import "./Posts.css";
import Post from "../Post/Post";
import { type Postdata } from "../../hooks/usePosts";

interface PostshareProps {
  // refreshKey: number;
  onPostCreated: () => void;
  postsData: Postdata[];
}

const Posts = ({ onPostCreated, postsData }: PostshareProps) => {
  return (
    <>
      <div className="Posts">
        {postsData.map((post) => (
          <Post Data={post} key={post.id} onPostCreated={onPostCreated} />
        ))}
      </div>
    </>
  );
};
export default Posts;
