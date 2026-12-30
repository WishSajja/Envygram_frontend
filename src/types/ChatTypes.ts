export interface ConversationParticipant {
  userId: string;
  userName: string;
  profilePicture?: string | null;
}

export interface LastMessage {
  id: number;
  content: string;
  senderId: string;
  sentAt: string;
}

// Matches Envygram_API.DTOs.ChatDTOs.ConversationResponse
export interface Conversation {
  id: number;
  createdAt: string;
  updatedAt: string;
  participants: ConversationParticipant[];
  lastMessage?: LastMessage | null;
  unreadCount: number;
}

// Matches Envygram_API.DTOs.ChatDTOs.MessageResponse
export interface MessageResponse {
    id: number;
  conversationId: number;
  content: string;
  senderId: string;
  senderUserName: string;
  senderProfilePicture: string | null;
  sentAt: string;
  editedAt: string | null;
}

// Matches Envygram_API.DTOs.ChatDTOs.MessagePageResponse
export interface MessagePageResponse {
  messages: MessageResponse[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ConversationResponse {
    id: number;
    createdAt: string;
    updatedAt: string;
    participants: ConversationParticipantResponse[];
    lastMessage: LastMessageResponse | null;
    unreadCount: number;
}

export interface ConversationParticipantResponse {
    userId: string;
    userName: string;
    profilePicture: string | null;
}

export interface LastMessageResponse {
    id: number;
    content: string;
    senderId: string;
    sentAt: string;
}
