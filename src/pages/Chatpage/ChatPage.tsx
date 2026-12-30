import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { HubConnectionState, type HubConnection } from "@microsoft/signalr";
import { Box, Paper } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useChatSignalR } from "../../hooks/useChatSignalR";
import {
  joinConversation,
  leaveConversation,
} from "../../services/chatConnection";
import type {
  ConversationResponse,
  MessageResponse,
} from "../../types/ChatTypes";
import {
  getConversations,
  getMessages,
  sendMessage,
} from "../../hooks/useMessages";
import ChatWindow from "../../Components/ChatWindow/ChatWindow";
import ChatSidebar from "../../Components/ChatSideBar/ChatSideBar";
import { UserContext } from "../../context/usercontext";

const MIN_SIDEBAR_WIDTH = 220;
const MAX_SIDEBAR_WIDTH = 480;
const DEFAULT_SIDEBAR_WIDTH = 300;

const ChatPage = () => {
  const { loggedInUserData, refreshKey, setRefreshKey } =
    useContext(UserContext);

  const [messages, setMessages] = useState<MessageResponse[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<
    number | null
  >(null);
  const [conversations, setConversations] = useState<ConversationResponse[]>(
    [],
  );
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [mobilePane, setMobilePane] = useState<"sidebar" | "window">("sidebar");

  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_WIDTH);
  const isResizingRef = useRef(false);

  const isDesktop = useMediaQuery("(min-width: 48em)");

  const connectionRef = useRef<HubConnection | null>(null);
  const selectedConversationIdRef = useRef<number | null>(
    selectedConversationId,
  );
  selectedConversationIdRef.current = selectedConversationId;

  const handleResizeStart = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    isResizingRef.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isResizingRef.current) return;
      const nextWidth = Math.min(
        MAX_SIDEBAR_WIDTH,
        Math.max(MIN_SIDEBAR_WIDTH, moveEvent.clientX),
      );
      setSidebarWidth(nextWidth);
    };

    const handlePointerUp = () => {
      isResizingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  }, []);

  const handleReceiveMessage = useCallback((message: MessageResponse) => {
    setMessages((prev) => {
      const alreadyExists = prev.some((m) => m.id === message.id);
      if (alreadyExists) return prev;
      return [...prev, message];
    });
  }, []);

  const handleReconnected = useCallback(() => {
    const activeConnection = connectionRef.current;
    const activeConversationId = selectedConversationIdRef.current;
    if (!activeConnection || activeConversationId === null) return;

    void joinConversation(activeConnection, activeConversationId);
  }, []);

  const { connection, connectionState, connectionError } = useChatSignalR({
    onReceiveMessage: handleReceiveMessage,
    onReconnected: handleReconnected,
  });

  connectionRef.current = connection;

  useEffect(() => {
    if (
      !connection ||
      connectionState !== HubConnectionState.Connected ||
      selectedConversationId === null
    ) {
      return;
    }

    const conversationId = selectedConversationId;
    let isActive = true;

    const joinAndLoad = async () => {
      setIsLoadingMessages(true);
      try {
        await joinConversation(connection, conversationId);
        const messageData = await getMessages(conversationId);
        if (!isActive) return;

        setMessages(messageData.messages);
      } catch (error) {
        if (isActive) {
          console.error("Failed to join conversation or load messages:", error);
        }
      } finally {
        if (isActive) {
          setIsLoadingMessages(false);
        }
      }
    };

    void joinAndLoad();

    return () => {
      isActive = false;
      void leaveConversation(connection, conversationId).catch((error) => {
        console.error("Failed to leave conversation group:", error);
      });
    };
  }, [connection, connectionState, selectedConversationId]);

  const handleSelectConversation = (conversationId: number) => {
    setMobilePane("window");
    if (conversationId === selectedConversationId) return;
    setMessages([]);
    setSelectedConversationId(conversationId);
  };

  const handleBackToList = () => {
    setMobilePane("sidebar");
  };

  const handleSendMessage = async () => {
    const trimmed = draft.trim();
    if (selectedConversationId === null || !trimmed || isSending) return;

    try {
      setIsSending(true);
      const sentMessage = await sendMessage(selectedConversationId, trimmed);
      setDraft("");
      if (sentMessage) {
        handleReceiveMessage(sentMessage);
      }
      setRefreshKey((k: number) => k + 1);
    } catch (error) {
      console.error("failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  };

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return conversations;

    return conversations.filter((conv) => {
      const matchesParticipant = conv.participants.some(
        (p) =>
          String(p.userId) !== String(loggedInUserData?.id) &&
          p.userName?.toLowerCase().includes(q),
      );
      const matchesLastMessage =
        conv.lastMessage?.content?.toLowerCase().includes(q) ?? false;

      return matchesParticipant || matchesLastMessage;
    });
  }, [conversations, searchQuery, loggedInUserData?.id]);

  const activeConversation = conversations.find(
    (c) => c.id === selectedConversationId,
  );

  useEffect(() => {
    let isActive = true;
    const fetchConversations = async () => {
      try {
        const data = await getConversations();
        if (isActive) setConversations(data);
      } catch (error) {
        console.error("failed to fetch conversations:", error);
      }
    };
    void fetchConversations();
    return () => {
      isActive = false;
    };
  }, [refreshKey]);

  return (
    <Box
      pos="fixed"
      top={0}
      left={0}
      right={0}
      bottom={0}
      w="100vw"
      h="100dvh"
      style={{
        zIndex: 100,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        isolation: "isolate",
      }}
    >
      <Paper
        withBorder={false}
        radius={0}
        w="100%"
        flex={1}
        data-desktop={isDesktop ? "true" : "false"}
        style={{
          display: "flex",
          minHeight: 0,
          overflow: "hidden",
          backgroundColor: "var(--mantine-color-orange-0)",
        }}
      >
        <ChatSidebar
          conversations={filteredConversations}
          selectedConversationId={selectedConversationId}
          searchQuery={searchQuery}
          connectionState={connectionState}
          onSearchChange={setSearchQuery}
          onSelectConversation={handleSelectConversation}
          isMobileVisible={mobilePane === "sidebar"}
          width={isDesktop ? sidebarWidth : undefined}
        />

        {/* Drag handle (desktop only) */}
        <Box
          display={{ base: "none", sm: "block" }}
          onPointerDown={handleResizeStart}
          onDoubleClick={() => setSidebarWidth(DEFAULT_SIDEBAR_WIDTH)}
          style={{
            width: 6,
            cursor: "col-resize",
            flexShrink: 0,
            backgroundColor: "transparent",
            position: "relative",
            zIndex: 5,
            marginLeft: -3,
            marginRight: -3,
            transition: "background-color 120ms ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
              "var(--mantine-color-orange-3)";
          }}
          onMouseLeave={(e) => {
            if (!isResizingRef.current) {
              e.currentTarget.style.backgroundColor = "transparent";
            }
          }}
        />

        <ChatWindow
          conversation={activeConversation}
          selectedConversationId={selectedConversationId}
          messages={messages}
          isLoadingMessages={isLoadingMessages}
          isSending={isSending}
          connectionError={connectionError}
          draft={draft}
          onDraftChange={setDraft}
          onSendMessage={() => void handleSendMessage()}
          onBackToList={handleBackToList}
          isMobileVisible={mobilePane === "window"}
        />
      </Paper>
    </Box>
  );
};

export default ChatPage;
