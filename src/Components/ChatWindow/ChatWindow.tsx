import {
  ActionIcon,
  Alert,
  Avatar,
  Box,
  Button,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import type {
  ConversationResponse,
  MessageResponse,
} from "../../types/ChatTypes";
import { useContext, useEffect, useRef } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { UserContext } from "../../context/usercontext";
import { formatMessageTime } from "../../Utils/HelperFucntions";

interface ChatWindowProps {
  conversation: ConversationResponse | undefined;
  selectedConversationId: number | null;
  messages: MessageResponse[];
  isLoadingMessages: boolean;
  isSending: boolean;
  connectionError: string | null;
  draft: string;
  onDraftChange: (value: string) => void;
  onSendMessage: () => void;
  onBackToList: () => void;
  isMobileVisible: boolean;
}

const ChatWindow = ({
  conversation,
  selectedConversationId,
  messages,
  isLoadingMessages,
  isSending,
  connectionError,
  draft,
  onDraftChange,
  onSendMessage,
  onBackToList,
  isMobileVisible,
}: ChatWindowProps) => {
  const { loggedInUserData } = useContext(UserContext);

  const otherParticipant = conversation?.participants.find(
    (c) => c.userId !== loggedInUserData?.id,
  );
  const bottomRef = useRef<HTMLDivElement>(null);
  const prevConversationIdRef = useRef(conversation?.id);

  useEffect(() => {
    if (!conversation?.id) return;

    const isConversationSwitch =
      prevConversationIdRef.current !== conversation?.id;
    prevConversationIdRef.current = conversation?.id;

    // Instant jump on open/switch; smooth scroll for new incoming messages
    bottomRef.current?.scrollIntoView({
      behavior: isConversationSwitch ? "auto" : "smooth",
      block: "end",
    });
  }, [conversation?.id, messages.length, messages[messages.length - 1]?.id]);

  return (
    <Box
      flex={1}
      mah="100%"
      display={{ base: isMobileVisible ? "flex" : "none", sm: "flex" }}
      style={{
        flexDirection: "column",
        minWidth: 0,
        backgroundColor: "#fffaf5",
      }}
    >
      {/* Header */}
      <Group
        px={{ base: "sm", sm: "lg" }}
        py="sm"
        gap="sm"
        wrap="nowrap"
        style={{
          backgroundColor: "var(--mantine-color-body)",
          borderBottom: "1px solid var(--mantine-color-orange-2)",
        }}
      >
        <ActionIcon
          variant="subtle"
          color="orange"
          size="lg"
          onClick={onBackToList}
          aria-label="Back to conversations"
          display={{ base: "inline-flex", sm: "none" }}
        >
          <ArrowLeft size={18} />
        </ActionIcon>

        {conversation ? (
          <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
            <Avatar
              radius="xl"
              size="md"
              color="orange"
              src={otherParticipant?.profilePicture}
            />
            <Box style={{ minWidth: 0 }}>
              <Text size="sm" fw={600} truncate>
                {otherParticipant?.userName ?? "Conversation"}
              </Text>
            </Box>
          </Group>
        ) : (
          <Text size="sm" c="dimmed" fw={500}>
            Select a conversation
          </Text>
        )}
      </Group>

      {connectionError && (
        <Alert
          color="red"
          title="SignalR Error"
          m={{ base: "xs", sm: "md" }}
          mb={0}
        >
          {connectionError}
        </Alert>
      )}

      {/* Messages */}
      <ScrollArea flex={1} p={{ base: "sm", sm: "lg" }} offsetScrollbars>
        {selectedConversationId === null ? (
          <Text c="dimmed" ta="center" mt="xl">
            Pick a conversation from the sidebar to join its group.
          </Text>
        ) : isLoadingMessages && messages.length === 0 ? (
          <Text c="dimmed" ta="center" mt="xl">
            Loading messages...
          </Text>
        ) : messages.length === 0 ? (
          <Text c="dimmed" ta="center" mt="xl">
            No messages yet.
          </Text>
        ) : (
          <Stack gap="md">
            {messages.map((message) => {
              const isOwnMessage =
                loggedInUserData?.id !== undefined &&
                String(message.senderId) === String(loggedInUserData.id);
              const formattedTime = formatMessageTime(message.sentAt);

              return (
                <Box
                  key={message.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isOwnMessage ? "flex-end" : "flex-start",
                    gap: 4,
                  }}
                >
                  <Paper
                    radius="md"
                    px="md"
                    py="xs"
                    ms={isOwnMessage ? "auto" : 0}
                    me={isOwnMessage ? 0 : "auto"}
                    maw={{ base: "85%", sm: "70%" }}
                    style={{
                      overflowWrap: "anywhere",
                      display: "inline-flex",
                      alignItems: "flex-end",
                      gap: 8,
                    }}
                    bg={isOwnMessage ? "#ff7308d4" : "#888585"}
                    c="#fff5f5"
                  >
                    <Text size="sm" style={{ flex: "1 1 auto" }}>
                      {message.content}
                    </Text>

                    {formattedTime && (
                      <Text
                        component="span"
                        size="10px"
                        lh={1}
                        style={{
                          flexShrink: 0,
                          userSelect: "none",
                          opacity: isOwnMessage ? 0.85 : 0.65,
                          transform: "translateY(2px)",
                        }}
                      >
                        {formattedTime}
                      </Text>
                    )}
                  </Paper>
                </Box>
              );
            })}
          </Stack>
        )}
        <div ref={bottomRef} />
      </ScrollArea>

      {/* Bottom Composer */}
      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          onSendMessage();
        }}
        px={{ base: "sm", sm: "lg" }}
        py="sm"
        style={{
          backgroundColor: "var(--mantine-color-body)",
          borderTop: "1px solid var(--mantine-color-orange-2)",
        }}
      >
        <Group gap="sm" wrap="nowrap">
          <TextInput
            flex={1}
            placeholder="Type a message..."
            radius="md"
            value={draft}
            onChange={(event) => onDraftChange(event.currentTarget.value)}
            disabled={selectedConversationId === null}
            styles={{
              input: {
                borderColor: "var(--mantine-color-orange-2)",
              },
            }}
          />
          <Button
            type="submit"
            color="orange"
            radius="md"
            loading={isSending}
            disabled={
              selectedConversationId === null || !draft.trim() || isSending
            }
          >
            <Send size={18} />
          </Button>
        </Group>
      </Box>
    </Box>
  );
};

export default ChatWindow;
