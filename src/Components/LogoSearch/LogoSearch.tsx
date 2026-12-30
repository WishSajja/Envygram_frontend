import "./LogoSearch.css";
import Logo from "../../img/logo.png";
import { UilSearch } from "@iconscout/react-unicons";
import { useState } from "react";
import type { UserListData } from "../../hooks/useUsers";
import { UserSearchModal } from "../../UserSearchModal/UserSearchModal";

interface LogoSearchProps {
  users: UserListData[];
  SearchQuery: string;
  IsLoading: boolean;
  handleFollow: (userId: string) => void;
  onSearchChange: React.Dispatch<React.SetStateAction<string>>;
}
const LogoSearch = ({
  users,
  SearchQuery,
  IsLoading,
  handleFollow,
  onSearchChange,
}: LogoSearchProps) => {
  const [isOpen, setisOpen] = useState(false);

  const close = () => {
    setisOpen(false);
  };

  return (
    <div className="LogoSearch">
      <img src={Logo} alt="logo" />
      <div className="search" onClick={() => setisOpen(true)}>
        <input type="text" placeholder="#Explore" readOnly />
        <div className="s-icon">
          <UilSearch />
        </div>
      </div>
      <UserSearchModal
        opened={isOpen}
        onClose={close}
        users={users}
        isLoadingUsers={IsLoading}
        title="Users"
        onFollowUser={handleFollow}
        SearchQuery={SearchQuery}
        onSearchChange={onSearchChange}
      />
    </div>
  );
};
export default LogoSearch;
