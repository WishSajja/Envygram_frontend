import { useEffect, useMemo, useRef } from "react";
import {
  Avatar,
  Box,
  CloseButton,
  Group,
  Modal,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { Search } from "lucide-react";
import type { UserListData } from "../hooks/useUsers";

interface UserSearchModalProps {
  opened: boolean;
  onClose: () => void;
  users: UserListData[];
  isLoadingUsers?: boolean;
  onFollowUser: (userId: string) => void;
  title?: string;
  SearchQuery: string;
  onSearchChange: React.Dispatch<React.SetStateAction<string>>;
}

export const UserSearchModal = ({
  opened,
  onClose,
  users,
  onFollowUser,
  title,
  onSearchChange,
  SearchQuery,
}: UserSearchModalProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset query when closing so the next open starts clean
  useEffect(() => {
    if (!opened) {
      onSearchChange("");
    }
  }, [opened]);

  const filteredUsers = useMemo(() => {
    const safeUsers = Array.isArray(users) ? users : [];
    const q = SearchQuery?.trim().toLowerCase();

    return safeUsers.filter((user) => {
      if (!q) return true;
      return user.userName?.toLowerCase().includes(q) ?? false;
    });
  }, [users, SearchQuery]);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={title}
      centered
      radius="md"
      size="md"
      styles={{
        header: {
          borderBottom: "1px solid var(--mantine-color-orange-2)",
        },
      }}
    >
      <Stack gap="sm">
        {/* <Text display={"none"}>{refreshKey}</Text> */}
        <TextInput
          ref={inputRef}
          data-autofocus
          placeholder="#Explore"
          radius="md"
          leftSection={<Search size={16} color="#cccacabd" />}
          value={SearchQuery}
          onChange={(event) => onSearchChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && SearchQuery) {
              event.stopPropagation();
              onSearchChange("");
            }
          }}
          rightSection={
            SearchQuery ? (
              <CloseButton
                size="sm"
                aria-label="Clear user search"
                onClick={() => onSearchChange("")}
              />
            ) : null
          }
          styles={{
            input: {
              borderColor: "#cccacabd",
            },
          }}
        />

        <ScrollArea.Autosize mah={320} offsetScrollbars>
          {filteredUsers.length === 0 ? (
            <Text size="sm" c="dimmed" ta="center" py="xl">
              {SearchQuery?.trim()
                ? `No users matching "${SearchQuery.trim()}".`
                : "No users available."}
            </Text>
          ) : (
            <Stack gap={4}>
              {filteredUsers.map((user) => (
                <Group
                  key={user.id}
                  justify="space-between"
                  wrap="nowrap"
                  gap="sm"
                  p="xs"
                  style={{
                    borderRadius: "var(--mantine-radius-md)",
                    transition: "background-color 120ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#e8e4e4da";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <Group
                    gap="sm"
                    wrap="nowrap"
                    style={{ minWidth: 0, flex: 1, cursor: "pointer" }}
                  >
                    <Avatar
                      radius="xl"
                      size="md"
                      color="orange"
                      src={user.profilePicture ?? undefined}
                    >
                      {user.firstName?.[0] ?? user.userName?.[0]?.toUpperCase()}
                    </Avatar>

                    <Box style={{ minWidth: 0 }}>
                      <Text size="sm" fw={600} truncate>
                        {user.firstName} {user.lastName}
                      </Text>
                      <Text size="xs" c="dimmed" truncate>
                        @{user.userName}
                      </Text>
                    </Box>
                  </Group>

                  <button
                    className={
                      user.isFollowedByCurrentUser
                        ? "button unfollow"
                        : "button fc-button"
                    }
                    style={{ flexShrink: 0 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      void onFollowUser(user.id);
                    }}
                  >
                    {user.isFollowedByCurrentUser ? "Unfollow" : "Follow"}
                  </button>
                </Group>
              ))}
            </Stack>
          )}
        </ScrollArea.Autosize>
      </Stack>
    </Modal>
  );
};
