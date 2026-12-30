import {
  Avatar,
  Badge,
  Box,
  CloseButton,
  Group,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
  Tooltip,
  UnstyledButton,
} from "@mantine/core";
import { HubConnectionState } from "@microsoft/signalr";
import type { ConversationResponse } from "../../types/ChatTypes";
import { useContext, useEffect, useRef, useState } from "react";
import { UserContext } from "../../context/usercontext";
import { MessageCirclePlus } from "lucide-react";
import { getAllUsers, type UserListData } from "../../hooks/useUsers";
import { NewChatModal } from "../../NewChatModal/NewChatModal";
import { formatMessageTime } from "../../Utils/HelperFucntions";

interface ChatSidebarProps {
  conversations: ConversationResponse[];
  selectedConversationId: number | null;
  searchQuery: string;
  connectionState: HubConnectionState;
  onSearchChange: (value: string) => void;
  onSelectConversation: (conversationId: number) => void;
  isMobileVisible: boolean;
  width?: number;
}

const ChatSidebar = ({
  conversations,
  selectedConversationId,
  searchQuery,
  onSearchChange,
  onSelectConversation,
  isMobileVisible,
  width,
}: ChatSidebarProps) => {
  const { loggedInUserData, refreshKey } = useContext(UserContext);
  const [users, setUsers] = useState<UserListData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [isOpened, setIsOpened] = useState(false);
  const handleClose = () => {
    setIsOpened(false);
  };

  useEffect(() => {
    let isActive = true;

    const fetchUsers = async () => {
      if (!loggedInUserData?.id) return;

      try {
        setIsLoading(true);
        const data = await getAllUsers();
        if (isActive) setUsers(data);
      } catch (error) {
        console.error("Failed to fetch Users:", error);
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    void fetchUsers();
    return () => {
      isActive = false;
    };
  }, [loggedInUserData?.id, refreshKey]);

  const textInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    textInputRef.current?.focus();
  }, []);

  return (
    <Box
      w={width !== undefined ? width : { base: "100%", sm: 280, md: 320 }}
      h="100%"
      display={{ base: isMobileVisible ? "flex" : "none", sm: "flex" }}
      style={{
        flexShrink: 0,
        minHeight: 0,
        borderRight: "1px solid var(--mantine-color-orange-2)",
        flexDirection: "column",
        backgroundColor: "var(--mantine-color-orange-0)",
      }}
    >
      <Box p={{ base: "sm", sm: "md" }} pb="sm">
        <Group justify="space-between" mb="sm">
          <Title order={3}>Chats</Title>
          <Tooltip
            label="Start Chat"
            withArrow
            position="bottom-end"
            color="#93918fcb"
          >
            <Box
              bg="orange"
              p={5}
              bdrs="sm"
              px={6}
              style={{ cursor: "pointer" }}
              onClick={() => setIsOpened(true)}
            >
              <MessageCirclePlus color="#e7e4e4" />
            </Box>
          </Tooltip>
        </Group>
        <TextInput
          placeholder="Search conversations..."
          radius="md"
          ref={textInputRef}
          value={searchQuery}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && searchQuery) {
              onSearchChange("");
            }
          }}
          rightSection={
            searchQuery ? (
              <CloseButton
                size="sm"
                aria-label="Clear search"
                onClick={() => onSearchChange("")}
              />
            ) : null
          }
          styles={{
            input: {
              backgroundColor: "var(--mantine-color-body)",
              borderColor: "var(--mantine-color-orange-2)",
            },
          }}
        />
      </Box>

      <ScrollArea flex={1} px="xs" pb="xs">
        {conversations.length === 0 ? (
          <Text size="sm" c="dimmed" ta="center" py="xl">
            {searchQuery.trim()
              ? `No conversations matching "${searchQuery.trim()}".`
              : "No conversations yet."}
          </Text>
        ) : (
          <Stack gap={4}>
            {conversations.map((conv) => {
              const isSelected = conv.id === selectedConversationId;
              const otherParticipant = conv.participants.find(
                (c) => c.userId !== loggedInUserData?.id,
              );

              const lastMessageText = conv.lastMessage?.content ?? "";
              const lastMessageAt = conv.lastMessage?.sentAt ?? conv.updatedAt;
              const unreadCount = conv.unreadCount ?? 0;
              const hasUnread = unreadCount > 0;
              const formattedStamp = formatMessageTime(lastMessageAt);

              return (
                <UnstyledButton
                  key={conv.id}
                  onClick={() => onSelectConversation(conv.id)}
                  p="sm"
                  w="100%"
                  style={{
                    borderRadius: "var(--mantine-radius-md)",
                    backgroundColor: isSelected ? "#ccc9c9da" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#ccc9c9da";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = isSelected
                      ? "#ccc9c9da"
                      : "transparent";
                  }}
                >
                  <Group wrap="nowrap" align="center" gap="sm">
                    <Avatar
                      radius="xl"
                      size="md"
                      color="orange"
                      src={otherParticipant?.profilePicture}
                    />

                    <Box style={{ flex: 1, minWidth: 0 }}>
                      <Group
                        justify="space-between"
                        align="baseline"
                        wrap="nowrap"
                        gap="xs"
                      >
                        <Text size="sm" fw={hasUnread ? 700 : 600} truncate>
                          {otherParticipant?.userName}
                        </Text>

                        {formattedStamp && (
                          <Text
                            size="xs"
                            fw={hasUnread ? 600 : 400}
                            c={hasUnread ? "orange.6" : "dimmed"}
                            style={{ flexShrink: 0 }}
                          >
                            {formattedStamp}
                          </Text>
                        )}
                      </Group>

                      <Group
                        justify="space-between"
                        align="center"
                        wrap="nowrap"
                        gap="xs"
                        mt={2}
                      >
                        <Text
                          size="xs"
                          fw={hasUnread ? 500 : 400}
                          c={hasUnread ? "dark" : "dimmed"}
                          truncate
                        >
                          {lastMessageText}
                        </Text>

                        {hasUnread && (
                          <Badge
                            size="sm"
                            circle
                            color="orange"
                            variant="filled"
                            style={{ flexShrink: 0 }}
                          >
                            {unreadCount > 99 ? "99+" : unreadCount}
                          </Badge>
                        )}
                      </Group>
                    </Box>
                  </Group>
                </UnstyledButton>
              );
            })}
          </Stack>
        )}
      </ScrollArea>
      <NewChatModal
        onClose={handleClose}
        users={users}
        opened={isOpened}
        currentUserId={loggedInUserData?.id}
        isLoadingUsers={isLoading}
      />
    </Box>
  );
};

export default ChatSidebar;
