import { useContext, useEffect, useState } from "react";
import { getAllUsers, type UserListData } from "../../hooks/useUsers";
import FollowersCard from "../FollowersCard/FollowersCard";
import InfoCard from "../InfoCard/InfoCard";
import LogoSearch from "../LogoSearch/LogoSearch";
import { UserContext } from "../../context/usercontext";
import { toggleFollow } from "../../hooks/useFollowers";

const ProfileLeft = () => {
  const { loggedInUserData, refreshKey, setRefreshKey } =
    useContext(UserContext);

  const [users, setusers] = useState<UserListData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setisLoading] = useState(false);

  // fetch Users
  useEffect(() => {
    const fetchUsers = async () => {
      if (!loggedInUserData?.id) return;

      try {
        setisLoading(true);
        const data = await getAllUsers();
        setusers(data);
        setisLoading(false);
      } catch (error) {
        console.error("Failed to fetch Users:", error);
      }
    };

    fetchUsers();
  }, [loggedInUserData, refreshKey]);

  const handleFollow = async (userId: string) => {
    if (!loggedInUserData?.id) return;

    try {
      await toggleFollow(userId);
    } catch (error) {
      console.error("Failed to follow or unfollow user", error);
    } finally {
      setRefreshKey(4);
    }
  };

  return (
    <>
      <div className="Profileside">
        <LogoSearch
          users={users}
          SearchQuery={searchQuery}
          IsLoading={isLoading}
          handleFollow={handleFollow}
          onSearchChange={setSearchQuery}
        />
        <InfoCard />
        <FollowersCard handleFollow={handleFollow} />
      </div>
    </>
  );
};
export default ProfileLeft;
