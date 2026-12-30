import "./Post.css";
import {
  deletePost,
  toggleLike,
  updatePost,
  type Postdata,
} from "../../hooks/usePosts";
import { useContext, useState } from "react";
import { UserContext } from "../../context/usercontext";
import {
  TrashLeaf,
  Pencil,
  Upload,
  Trash2,
  MessageCircleText,
  Share2,
  Heart,
} from "lucide-react";
import {
  Group,
  Modal,
  Textarea,
  Button,
  FileButton,
  Text,
  Image,
  Box,
  Grid,
  ScrollArea,
  Divider,
} from "@mantine/core";
import Comments from "../Comments/Comments";

interface PostProps {
  Data: Postdata;
  onPostCreated: () => void;
}

const Post = ({ Data, onPostCreated }: PostProps) => {
  const { loggedInUserData } = useContext(UserContext);

  const [isLiked, setIsLiked] = useState<boolean>(Data.isLikedByCurrentUser);
  const [likesCount, setLikesCount] = useState<number>(Data.likesCount);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [postOpened, setpostOpened] = useState(false);

  // editing states
  const [editOpened, setEditOpened] = useState(false);
  const [editDescription, setEditDescription] = useState("");
  const [newImage, setNewImage] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  // editing function
  const handleEdit = () => {
    setEditDescription(Data.description ?? "");
    setNewImage(null);
    setRemoveImage(false);
    setUpdateError("");
    setEditOpened(true);
  };

  const handleUpdate = async () => {
    const formData = new FormData();

    if (editDescription.trim()) {
      formData.append("Description", editDescription.trim());
    }

    if (newImage) {
      formData.append("Image", newImage);
    }

    if (removeImage) {
      formData.append("RemoveImage", "true");
    }

    try {
      setIsUpdating(true);
      setUpdateError("");

      await updatePost(Data.id, formData);

      setEditOpened(false);
      onPostCreated();
    } catch (error) {
      console.error("Failed to update post:", error);
      setUpdateError("Could not update your post. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  // deleting states
  const [deleteOpened, setdeleteOpened] = useState(false);
  const [isDeleting, setisDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // deleting function
  const handleDelete = async (postId: number) => {
    if (!loggedInUserData || isLoading) return;

    setisDeleting(true);
    setDeleteError("");
    try {
      await deletePost(postId);
      onPostCreated();
    } catch (error) {
      console.error("Failed to delete post:", error);
      setDeleteError("Failed to delete post. Please try again.");
    } finally {
      setisDeleting(false);
    }
  };

  const handleLike = async (postId: number) => {
    if (!loggedInUserData || isLoading) return;

    setIsLoading(true);

    try {
      const response = await toggleLike(postId);
      console.log(response);
      setIsLiked(response.isLikedByCurrentUser);
      setLikesCount(response.likesCount);
    } catch (error) {
      console.error("Failed to toggle like:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const hasActiveImage = Boolean((Data.imageUrl && !removeImage) || newImage);

  return (
    <div className="Post">
      {Data.imageUrl && (
        <img
          src={Data.imageUrl}
          alt="Post"
          onClick={() => {
            setpostOpened(true);
          }}
        />
      )}
      <div className="postReact">
        <Heart
          onClick={() => handleLike(Data.id)}
          fill={isLiked ? "#f35208" : "none"}
          color={isLiked ? "#f35208" : "currentColor"}
          style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
        />

        <MessageCircleText onClick={() => setpostOpened(true)} />
        <Share2 />
        {loggedInUserData?.id === Data.author?.id && (
          <div className="postOwnerActions">
            <Pencil onClick={handleEdit} />
            <TrashLeaf onClick={() => setdeleteOpened(true)} />
          </div>
        )}
      </div>
      <span style={{ color: "var(--gray)", fontSize: "12px" }}>
        {likesCount} likes
      </span>

      <div className="detail">
        <span>
          <b>@{Data.author?.userName ?? "Anonymous"}</b>
        </span>

        <span>{Data.description}</span>
      </div>

      <Modal
        opened={postOpened}
        onClose={() => setpostOpened(false)}
        centered
        size="min(1100px, 95vw)"
        p={{ base: "sm", md: "lg" }}
        withCloseButton
        radius="md"
        classNames={{
          content: "post-modal-content",
          body: "post-modal-body",
        }}
        styles={{
          header: {
            paddingBottom: 8,
          },
        }}
      >
        <Grid gap={{ base: "md", md: "lg" }} className="post-modal-grid">
          {/* LEFT: Post image (only renders if image exists) */}
          {Data.imageUrl && (
            <Grid.Col
              span={{ base: 12, md: 7 }}
              className="post-modal-media-col"
            >
              <Box w="100%" bg="#111" className="post-modal-media-box">
                <Image
                  src={Data.imageUrl}
                  alt="Post"
                  fit="contain"
                  className="post-modal-image"
                />
              </Box>
            </Grid.Col>
          )}

          {/* RIGHT: Post details and comments */}
          <Grid.Col
            span={{ base: 12, md: Data.imageUrl ? 5 : 12 }}
            className="post-modal-details-col"
          >
            {/* Scrollable Description and Comments */}
            <ScrollArea
              className="post-modal-scroll"
              py={{ base: "xs", md: "md" }}
              px="xs"
              type="auto"
            >
              <Group align="flex-start" gap="sm" mb="md" wrap="nowrap">
                <Image
                  src={Data.author?.profilePicture || "/default-profile.png"}
                  w={35}
                  h={35}
                  radius="xl"
                  fit="cover"
                  style={{ flexShrink: 0 }}
                />

                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Text size="sm" style={{ wordBreak: "break-word" }}>
                    <Text span fw={600}>
                      @{Data.author?.userName ?? "Anonymous"}{" "}
                    </Text>
                    {Data.description}
                  </Text>
                </Box>
              </Group>

              {postOpened && loggedInUserData && (
                <Comments
                  postId={Data.id}
                  currentUserId={loggedInUserData.id}
                />
              )}
            </ScrollArea>

            <Divider />

            {/* Likes and actions */}
            <Box pt="sm" px="xs" style={{ flexShrink: 0 }}>
              <Group gap="md" mb="xs">
                <Heart
                  onClick={() => handleLike(Data.id)}
                  fill={isLiked ? "#f35208" : "none"}
                  color={isLiked ? "#f35208" : "currentColor"}
                  style={{ cursor: isLoading ? "not-allowed" : "pointer" }}
                />
                <MessageCircleText size={24} style={{ cursor: "pointer" }} />
                <Share2 size={24} style={{ cursor: "pointer" }} />
              </Group>

              <Text fw={600} size="sm">
                {likesCount} likes
              </Text>
            </Box>
          </Grid.Col>
        </Grid>
      </Modal>

      <Modal
        opened={editOpened}
        onClose={() => setEditOpened(false)}
        title="Edit post"
        centered
      >
        <Textarea
          label="Description"
          placeholder="What's happening?"
          value={editDescription}
          onChange={(event) => setEditDescription(event.currentTarget.value)}
          minRows={3}
          autosize
        />

        <div style={{ marginTop: 20 }}>
          {hasActiveImage && (
            <img
              src={newImage ? URL.createObjectURL(newImage) : Data.imageUrl!}
              alt="Post preview"
              style={{
                width: "100%",
                borderRadius: 8,
                marginBottom: 12,
                objectFit: "cover",
                maxHeight: 280,
              }}
            />
          )}

          {newImage && (
            <p style={{ fontSize: 12, color: "gray", marginBottom: 8 }}>
              Selected: {newImage.name}
            </p>
          )}

          <Group grow gap="sm">
            <FileButton
              onChange={(file) => {
                if (file) {
                  setNewImage(file);
                  setRemoveImage(false);
                }
              }}
              accept="image/*"
            >
              {(props) => (
                <Button
                  {...props}
                  variant="default"
                  radius="md"
                  leftSection={<Upload size={16} />}
                  styles={{
                    root: {
                      color: "#111827",
                      fontWeight: 500,
                    },
                  }}
                >
                  {hasActiveImage ? "Replace Image" : "Upload Image"}
                </Button>
              )}
            </FileButton>

            {hasActiveImage && (
              <Button
                variant="default"
                radius="md"
                leftSection={<Trash2 size={16} />}
                onClick={() => {
                  setNewImage(null);
                  setRemoveImage(true);
                }}
                styles={{
                  root: {
                    color: "#DC2626",
                    fontWeight: 500,
                  },
                }}
              >
                Delete Current Image
              </Button>
            )}
          </Group>
        </div>

        {updateError && (
          <p style={{ color: "#DC2626", fontSize: 13, marginTop: 10 }}>
            {updateError}
          </p>
        )}

        <Group justify="flex-end" mt="lg">
          <Button variant="default" onClick={() => setEditOpened(false)}>
            Cancel
          </Button>

          <Button onClick={handleUpdate} loading={isUpdating}>
            Save changes
          </Button>
        </Group>
      </Modal>
      <Modal
        opened={deleteOpened}
        onClose={() => {
          if (!isDeleting) {
            setdeleteOpened(false);
            setDeleteError("");
          }
        }}
        title="Delete post"
        centered
      >
        <Text size="sm" mb="md">
          Are you sure you want to delete this post? This action cannot be
          undone.
        </Text>

        {deleteError && (
          <Text c="red" size="sm" mb="md">
            {deleteError}
          </Text>
        )}

        <Group justify="flex-end">
          <Button
            variant="default"
            onClick={() => setdeleteOpened(false)}
            disabled={isDeleting}
          >
            Cancel
          </Button>

          <Button
            color="red"
            loading={isDeleting}
            onClick={() => handleDelete(Data.id)}
          >
            Delete Post
          </Button>
        </Group>
      </Modal>
    </div>
  );
};

export default Post;
