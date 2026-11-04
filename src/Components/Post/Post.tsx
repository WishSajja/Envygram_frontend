import "./Post.css";
import Comment from "../../img/comment.png";
import Share from "../../img/share.png";
import Heart from "../../img/like.png";
import NotLike from "../../img/notlike.png";

export interface Postdata {
  img: string;
  name: string;
  desc: string;
  likes: number;
  liked: boolean;
}

interface PostProps {
  Data: Postdata;
}

const Post = ({ Data }: PostProps) => {
  return (
    <>
      <div className="Post">
        <img src={Data.img} alt="post" />

        <div className="postReact">
          <img src={Data.liked ? Heart : NotLike} alt="" />
          <img src={Comment} alt="" />
          <img src={Share} alt="" />
        </div>
        <span style={{ color: "var(--gray)", fontSize: "12px" }}>
          {Data.likes} likes
        </span>

        <div className="detail">
          <span>
            <b>{Data.name}</b>
          </span>
          <span>{Data.desc}</span>
        </div>
      </div>
    </>
  );
};
export default Post;
