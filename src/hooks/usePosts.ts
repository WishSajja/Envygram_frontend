import api from "../services/api";


export interface Author {
  id: string;
  userName: string;
  profilePicture: string | null; // Nullable in case a user hasn't uploaded an avatar
}

export interface Postdata {
  id: number;
  description: string;
  imageUrl: string | undefined; // Nullable if text-only posts are possible
  createdAt: string; // ISO 8601 date string
  updatedAt: string; // ISO 8601 date string
  author: Author;
  likesCount: number;
  isLikedByCurrentUser: boolean;
}

export interface PaginatedPostsResponse {
  posts: Postdata[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface LikeResponse {
  isLikedByCurrentUser: boolean;
  likesCount: number;
}

export const getAvailablePosts = async () =>{

    const response = await api.get<PaginatedPostsResponse>(`posts/getposts`);

    return response.data;
};

export const getpersonalPosts = async () =>{

    const response = await api.get<Postdata[]>(`posts/getpersonalposts`);

    return response.data;
};

export const getPostCount = async () =>{

    const response = await api.get<number>(`posts/getpostcount`);

    return response.data;
};

export const toggleLike = async (postId: number) => {
  const response = await api.post<LikeResponse>(`/posts/${postId}/like`);
  return response.data;
};

export const createPost = async (
  formData: FormData,
  idempotencyKey: string
) => {
  const response = await api.post(
    "posts/createpost",
    formData,
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    }
  );

  return response.data;
};

export const deletePost = async (postId: number) => {
  const response = await api.delete(`posts/${postId}/delete`);
  return response.data;
};

export const updatePost = async (
  postId: number,
  formData: FormData
) => {
  const response = await api.put(
    `posts/${postId}/update`,
    formData
  );

  return response.data;
};