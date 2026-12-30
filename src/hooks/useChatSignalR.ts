
import { useEffect, useRef, useState } from "react";

import {
    HubConnectionState,
    type HubConnection
} from "@microsoft/signalr";

import { createChatConnection } from "../services/chatConnection";
import type { MessageResponse } from "../types/ChatTypes";

export interface UseChatSignalROptions {
    onReceiveMessage: (message: MessageResponse) => void;
    onReconnected?: () => void;
}

export function useChatSignalR({onReceiveMessage, onReconnected }: UseChatSignalROptions) {

    // Stores our SignalR connection.
    const [connection, setConnection] =useState<HubConnection | null>(null);

    // Tracks the current connection status.
    const [connectionState, setConnectionState] = useState<HubConnectionState>(HubConnectionState.Disconnected);

    // Stores any connection error.
    const [connectionError, setConnectionError] = useState<string | null>(null);

    // Keeps the latest message callback.
    const onReceiveMessageRef = useRef(onReceiveMessage);

    onReceiveMessageRef.current = onReceiveMessage;

    const onReconnectedRef = useRef(onReconnected);

    onReconnectedRef.current=onReconnected;


    useEffect(() => {

        // Create a new SignalR connection.
        const chatConnection = createChatConnection();

        let isMounted = true;

        // Handle messages received from the backend.
        const handleReceiveMessage = (message: MessageResponse) => {
            onReceiveMessageRef.current(message);
        };

        // Register the ReceiveMessage event.
        chatConnection.on("ReceiveMessage", handleReceiveMessage);

        // Called when SignalR starts reconnecting.
        chatConnection.onreconnecting((error) => {
            if (!isMounted) return; // stop when the the component not mounted

            setConnectionState(HubConnectionState.Reconnecting); // update connection status

            setConnectionError(error?.message ?? "Connection lost. Reconnecting...");
        });

        // Called when SignalR successfully reconnects.
        chatConnection.onreconnected(() => {
        if (!isMounted) return;

          setConnectionState(HubConnectionState.Connected);
          setConnectionError(null);

          onReconnectedRef.current?.();
});

        // Called when the connection closes.
        chatConnection.onclose((error) => {
            if (!isMounted) return;

            setConnectionState(HubConnectionState.Disconnected); // update connection status

            if (error) {
                setConnectionError(error.message);
            }
        });

        setConnection(chatConnection);

        // Start the SignalR connection.
        const startConnection = async () => {
            try {
                setConnectionState(HubConnectionState.Connecting);

                await chatConnection.start();

                if (!isMounted) return;

                setConnectionState(HubConnectionState.Connected);
                setConnectionError(null);

                console.log("Connected to ChatHub!");
            }
            catch (error) {
                if (!isMounted) return;

                setConnectionState(HubConnectionState.Disconnected);

                setConnectionError(
                    error instanceof Error
                        ? error.message
                        : "Failed to connect to ChatHub."
                );

                console.error("SignalR connection failed:", error);
            }
        };

        void startConnection();

        // Clean up when the component unmounts.
        return () => {
            isMounted = false;

            chatConnection.off(
                "ReceiveMessage",
                handleReceiveMessage
            );

            void chatConnection.stop();
        };

    }, []);

    return {
        connection,
        connectionState,
        connectionError
    };
}
