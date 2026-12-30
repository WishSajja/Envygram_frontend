import { useEffect, useState } from "react";
import { Button, Textarea, Text, Group } from "@mantine/core";
import { Trash2 } from "lucide-react";
import {
  createComment,
  getPostComments,
  deleteComment,
} from "../../hooks/useComments";
import type { CommentData } from "../../hooks/useComments";

interface CommentsProps {
  postId: number;
  currentUserId: string;
}

interface PendingComment {
  content: string;
  idempotencyKey: string;
}

const Comments = ({ postId, currentUserId }: CommentsProps) => {
  const [comments, setComments] = useState<CommentData[]>([]);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getPostComments(postId);
        setComments(data);
      } catch {
        setError("Failed to load comments.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  // generate idempotencyKey
  // const idempotencyKeyRef = useRef<string | null>(null);
  const generateIdempotencyKey = (): string => {
    if (typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }

    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  };

  const handleSubmit = async () => {
    if (!content.trim() || isSubmitting) return;

    const storageKey = `pending-comment-${postId}`;

    try {
      setIsSubmitting(true);
      setError("");

      // Recover an existing submission, if one exists.
      const storedSubmission = sessionStorage.getItem(storageKey);

      let pendingComment: PendingComment;

      if (storedSubmission) {
        pendingComment = JSON.parse(storedSubmission);
      } else {
        pendingComment = {
          content: content.trim(),
          idempotencyKey: generateIdempotencyKey(),
        };

        sessionStorage.setItem(storageKey, JSON.stringify(pendingComment));
      }
      console.log("About to call createComment", {
        postId,
        pendingComment,
      });

      const newComment = await createComment(
        postId,
        {
          CommentMessage: pendingComment.content,
        },
        pendingComment.idempotencyKey,
      );

      setComments((previous) => [...previous, newComment]);
      setContent("");

      // Remove only after successful submission.
      sessionStorage.removeItem(storageKey);
    } catch (err) {
      console.error("Comment submission error:", err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDelete = async (commentId: number) => {
    try {
      setDeletingId(commentId);
      setError("");

      await deleteComment(commentId);

      setComments((previous) =>
        previous.filter((comment) => comment.id !== commentId),
      );
    } catch {
      setError("Failed to delete comment.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="comments-section mt-3">
      <Text fw={600} size="sm" mb="sm">
        Comments ({comments.length})
      </Text>

      <Textarea
        placeholder="Write a comment..."
        value={content}
        onChange={(event) => setContent(event.currentTarget.value)}
        minRows={2}
        maxRows={4}
        autosize
      />

      <Group justify="flex-end" mt="xs">
        <Button
          size="xs"
          onClick={handleSubmit}
          loading={isSubmitting}
          disabled={!content.trim() || isSubmitting}
        >
          Comment
        </Button>
      </Group>

      {error && (
        <Text c="red" size="xs" mt="sm">
          {error}
        </Text>
      )}

      {isLoading ? (
        <Text size="sm" c="dimmed" mt="md">
          Loading comments...
        </Text>
      ) : (
        <div className="mt-3">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="d-flex align-items-start gap-2 mb-3"
            >
              <img
                src={comment.profilePicture || "/default-profile.png"}
                alt=""
                width={35}
                height={35}
                className="rounded-circle"
                style={{ objectFit: "cover" }}
              />

              <div className="flex-grow-1">
                <Text size="sm" fw={600}>
                  {comment.userName ? `@${comment.userName}` : "Anonymous"}
                </Text>

                <Text size="sm">{comment.content}</Text>

                {comment.userId === currentUserId && (
                  <Button
                    variant="subtle"
                    color="#ed7c03"
                    vars={() => ({
                      root: {
                        "--button-hover": "rgba(41, 39, 36, 0.06)",
                      },
                    })}
                    size="compact-xs"
                    loading={deletingId === comment.id}
                    disabled={deletingId !== null}
                    onClick={() => handleDelete(comment.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Comments;
