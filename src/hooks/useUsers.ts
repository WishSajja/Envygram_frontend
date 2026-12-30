import api from "../services/api";


export interface UserListData {
  id: string;
  userName: string;
  firstName: string | null;
  lastName: string | null;
  profilePicture: string | null;
  isFollowedByCurrentUser: boolean;
}

export const getAllUsers = async () => {
  const response = await api.get<UserListData[]>("user/all");
  return response.data;
};