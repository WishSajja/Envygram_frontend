import api from "../services/api";
import type {
  ConversationResponse,
  MessagePageResponse,
  MessageResponse,
} from "../types/ChatTypes";

export const getMessages = async (conversationId: number) => {
  const response = await api.get<MessagePageResponse>(
    `chat/conversations/${conversationId}/getmessages`,
  );

  return response.data;
};

export const sendMessage = async (
  conversationId: number | null,
  content: string | undefined,
) => {
  const response = await api.post<MessageResponse>(
    `chat/conversations/${conversationId}/sendmessage`,
    { content },
  );
  return response.data;
};

export const getConversations = async () => {
  const response = await api.get<ConversationResponse[]>(`chat/conversations`);

  return response.data;
};

export const createConversation = async (otherUserId: string) => {
  const response = await api.post<ConversationResponse>(
    `chat/createconversation`,
    { otherUserId },
  );

  return response.data;
};
