import type { Conversation,  MessagePageResponse, MessageResponse } from '../types/ChatTypes';
import api from './api';


export const getConversations = async (): Promise<Conversation[]> => {
  const response = await api.get<Conversation[]>('chat/conversations');
  return response.data;
};

export const getMessages = async (
  conversationId: number,
  page = 1,
  pageSize = 30
): Promise<MessagePageResponse> => {
  const response = await api.get<MessagePageResponse>(
    `chat/conversations/${conversationId}/getmessages`,
    { params: { page, pageSize } }
  );
  return response.data;
};

export const sendMessage = async (
  conversationId: number,
  content: string
): Promise<MessageResponse> => {
  const response = await api.post<MessageResponse>(
    `chat/conversations/${conversationId}/sendmessage`,
    { content }
  );
  return response.data;
};

export const createConversation = async (
  otherUserId: string
): Promise<Conversation> => {
  const response = await api.post<Conversation>('chat/createconversation', {
    otherUserId,
  });
  return response.data;
};
