import {
  HubConnection,
  HubConnectionBuilder,
  LogLevel,
} from "@microsoft/signalr";

import { getAccessToken } from "../services/authTokens";
import type { MessageResponse } from "../types/ChatTypes";

const CHAT_HUB_URL = `http://${window.location.hostname}:80/hubs/chat`;

export const createChatConnection = (): HubConnection => {
  return new HubConnectionBuilder()
    .withUrl(CHAT_HUB_URL, {
      accessTokenFactory: () => getAccessToken() ?? "",
    })
    .withAutomaticReconnect()
    .configureLogging(LogLevel.Information)
    .build();
};

// Join a conversation group
export const joinConversation = async (
  connection: HubConnection,
  conversationId: number
): Promise<void> => {
  await connection.invoke("JoinConversation", conversationId);
};

// Leave a conversation group
export const leaveConversation = async (
  connection: HubConnection,
  conversationId: number
): Promise<void> => {
  await connection.invoke("LeaveConversation", conversationId);
};


export const onReceiveMessage = (
  connection: HubConnection,
  callback: (message: MessageResponse) => void
): void => {
  connection.on("ReceiveMessage", callback); // registers the listener(callback)
};

export const offReceiveMessage = (
  connection: HubConnection,
  callback: (message: MessageResponse) => void
): void => {
  connection.off("ReceiveMessage", callback); // removes the listener(callback)
};