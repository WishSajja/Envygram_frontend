import api from "../services/api";



export interface CommentData {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  userId: string | null;
  userName: string | null;
  profilePicture: string | null;
}


export interface CreateCommentRequest {
  CommentMessage: string;
}

export interface UpdateCommentRequest {
  content: string;
}

// Create a comment
export const createComment = async (
  postId: number,
  data: CreateCommentRequest,
  idempotencyKey: string,
) => {
  const response = await api.post<CommentData>(
    `comment/${postId}/createcomment`,
    data,
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    },
  );

  return response.data;
};

// Get comments for a post
export const getPostComments = async (postId: number) => {
  const response = await api.get<CommentData[]>(
    `comment/post/${postId}/comments`,
  );

  return response.data;
};

// Update a comment
export const updateComment = async (
  commentId: number,
  data: UpdateCommentRequest,
) => {
  const response = await api.put(
    `comments/${commentId}`,
    data,
  );

  return response.data;
};

// Delete a comment
export const deleteComment = async (commentId: number) => {
  const response = await api.delete(
    `comment/${commentId}/delete`, 
  );

  return response.data;
};