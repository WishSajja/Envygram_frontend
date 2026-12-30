import "./FollowersCard.css";
import { getAllUsers, type UserListData } from "../../hooks/useUsers";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/usercontext";

interface FollowersCardProps {
  // users: UserListData[];
  handleFollow: (userId: string) => void;
}

const FollowersCard = ({ handleFollow }: FollowersCardProps) => {
  const { setRefreshKey, loggedInUserData, refreshKey } =
    useContext(UserContext);

  const [users, setusers] = useState<UserListData[]>([]);
  // const [isLoading, setisLoading] = useState(false);

  // fetch Users
  useEffect(() => {
    const fetchUsers = async () => {
      if (!loggedInUserData?.id) return;

      try {
        // setisLoading(true);
        const data = await getAllUsers();
        setusers(data);
        // setisLoading(false);
      } catch (error) {
        console.error("Failed to fetch Users:", error);
      }
    };

    fetchUsers();
    setRefreshKey(7);
  }, [loggedInUserData, refreshKey]);
  console.log(users);
  return (
    <>
      <div className="followerCard">
        <h3>People/Suggestions</h3>
        {users?.map((user, index) => (
          <div className="follower" key={index}>
            <div>
              <img
                src={user.profilePicture ?? undefined}
                className="followerImg"
              />
              <div className="name">
                <span>
                  {user.firstName} {user.lastName}
                </span>
                <span>@{user.userName}</span>
              </div>
            </div>
            <button
              className={
                user.isFollowedByCurrentUser
                  ? "button unfollow"
                  : "button fc-button"
              }
              onClick={() => {
                handleFollow(user.id);
              }}
            >
              {user.isFollowedByCurrentUser
                ? "Unfollow"
                : // : isLoading
                  // ? "........"
                  "Follow"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default FollowersCard;
