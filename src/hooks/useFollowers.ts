import api from "../services/api";

export interface userDataform {
    id:string,
    userName?: string,
    firstName?: string,
    lastName?: string,
    profilePicture?: string | undefined,
}

export interface FollowCounts {
  followersCount: number;
  followingCount: number;
}
export interface FollowResponse {
  isFollowing: boolean;
  message: string;
}


export const getFollowers = async (userId:string) =>{

    const response = await api.get<userDataform[]>(`follow/${userId}/followers`);

    return response.data;
};


export const toggleFollow = async (userId: string) => {
  const response = await api.post<FollowResponse>(`follow/${userId}`);
  return response.data;
};



export const getFollowCounts = async (userId: string) => {
  const response = await api.get<FollowCounts>(
    `follow/${userId}/counts`
  );

  return response.data;
};