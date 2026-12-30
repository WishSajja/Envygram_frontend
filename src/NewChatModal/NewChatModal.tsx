import { useContext, useEffect, useMemo, useState } from "react";
import {
  Avatar,
  Box,
  CloseButton,
  Group,
  Loader,
  Modal,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { Search } from "lucide-react";
import { type UserListData } from "../hooks/useUsers";
import { createConversation } from "../hooks/useMessages";
import { UserContext } from "../context/usercontext";

interface NewChatModalProps {
  opened: boolean;
  onClose: () => void;
  users: UserListData[];
  currentUserId?: string | null;
  isLoadingUsers?: boolean;
}

export const NewChatModal = ({
  opened,
  onClose,
  users,
  isLoadingUsers = false,
}: NewChatModalProps) => {
  const { setRefreshKey, loggedInUserData } = useContext(UserContext);

  // const [query, setQuery] = useState("");
  const [startingUserId, setStartingUserId] = useState<number | string | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // const filteredUsers = users.filter((u) => u.id !== currentUserId);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;

    return users.filter((user) => user.userName?.toLowerCase().includes(q));
  }, [searchQuery, loggedInUserData?.id]);

  useEffect(() => {
    if (!opened) {
      setSearchQuery("");
      setError(null);
      setStartingUserId(null);
    }
  }, [opened]);

  const onStartConversation = async (userId: string) => {
    try {
      await createConversation(userId);
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  };

  const handleSelectUser = async (userId: string) => {
    if (startingUserId !== null) return;
    setError(null);
    setStartingUserId(userId);
    try {
      await onStartConversation(userId);
      setRefreshKey(3);

      onClose();
    } catch (err) {
      console.error("Failed to start conversation:", err);
      setError("Could not start conversation. Please try again.");
    } finally {
      setStartingUserId(null);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="New chat"
      centered
      radius="md"
      overlayProps={{ backgroundOpacity: 0.35, blur: 2 }}
      styles={{
        header: {
          backgroundColor: "#fffaf5",
          borderBottom: "1px solid var(--mantine-color-orange-2)",
        },
        body: {
          backgroundColor: "#fffaf5",
          paddingTop: "var(--mantine-spacing-md)",
        },
      }}
    >
      <Stack gap="sm">
        <TextInput
          data-autofocus
          placeholder="Search people..."
          radius="md"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          leftSection={<Search size={16} />}
          autoFocus
          onKeyDown={(event) => {
            if (event.key === "Escape" && searchQuery) {
              setSearchQuery("");
            }
          }}
          rightSection={
            searchQuery ? (
              <CloseButton
                size="sm"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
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

        {error && (
          <Text size="xs" c="red">
            {error}
          </Text>
        )}

        <ScrollArea h={300} offsetScrollbars>
          {isLoadingUsers ? (
            <Group justify="center" py="xl">
              <Loader color="orange" size="sm" />
              <Text size="sm" c="dimmed">
                Loading users...
              </Text>
            </Group>
          ) : filteredUsers.length === 0 ? (
            <Text size="sm" c="dimmed" ta="center" py="xl">
              {searchQuery.trim()
                ? "No matching users found."
                : "No users available."}
            </Text>
          ) : (
            <Stack gap={4}>
              {filteredUsers.map((user) => {
                const isStarting = String(startingUserId) === user.id;
                return (
                  <UnstyledButton
                    key={user.id}
                    onClick={() => void handleSelectUser(user.id)}
                    disabled={startingUserId !== null}
                    p="sm"
                    w="100%"
                    style={{
                      borderRadius: "var(--mantine-radius-md)",
                      border: "1px solid transparent",
                      transition: "background-color 120ms ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#ccc9c9da";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <Group justify="space-between" wrap="nowrap">
                      <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                        <Avatar
                          radius="xl"
                          size="md"
                          color="orange"
                          src={user.profilePicture ?? undefined}
                        />
                        <Box style={{ minWidth: 0 }}>
                          <Text size="sm" fw={600} truncate>
                            {user.userName}
                          </Text>
                        </Box>
                      </Group>

                      {isStarting && <Loader size="xs" color="orange" />}
                    </Group>
                  </UnstyledButton>
                );
              })}
            </Stack>
          )}
        </ScrollArea>
      </Stack>
    </Modal>
  );
};
