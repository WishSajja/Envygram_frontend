import "./PostShare.css";
import Profileimage from "../../img/profileImg.jpg";
import {
  UilScenery,
  UilPlayCircle,
  UilLocationPoint,
  UilSchedule,
  UilTimes,
} from "@iconscout/react-unicons";
import {
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { UserContext } from "../../context/usercontext";
import { createPost } from "../../hooks/usePosts";

interface PostShareProps {
  onPostCreated: () => void;
}

interface PendingPost {
  description: string;
  idempotencyKey: string;
}

const PostShare = ({ onPostCreated }: PostShareProps) => {
  const { loggedInUserData } = useContext(UserContext);

  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const imageRef = useRef<HTMLInputElement | null>(null);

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

  // Clean up temporary preview URLs.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const onImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setPreviewUrl("");

    if (imageRef.current) {
      imageRef.current.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (!description.trim() && !imageFile) {
      setError("Write something or select an image to share.");
      return;
    }

    const storageKey = "pending-post";

    try {
      setIsSubmitting(true);
      setError("");

      // Recover an existing submission, if one exists.
      const storedSubmission = sessionStorage.getItem(storageKey);

      let pendingPost: PendingPost;

      if (storedSubmission) {
        pendingPost = JSON.parse(storedSubmission);
      } else {
        pendingPost = {
          description: description.trim(),
          idempotencyKey: generateIdempotencyKey(),
        };

        sessionStorage.setItem(storageKey, JSON.stringify(pendingPost));
      }

      const formData = new FormData();

      if (pendingPost.description) {
        formData.append("Description", pendingPost.description);
      }

      if (imageFile) {
        formData.append("Image", imageFile);
      }

      await createPost(formData, pendingPost.idempotencyKey);

      // Clear the form after successful submission.
      setDescription("");
      clearImage();

      // Remove the pending submission only after success.
      sessionStorage.removeItem(storageKey);

      onPostCreated();
    } catch (error) {
      console.error("Post submission error:", error);
      setError("Could not create your post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const options = [
    {
      label: "Photo",
      color: "var(--photo)",
      Icon: UilScenery,
      onClick: () => imageRef.current?.click(),
    },
    { label: "Video", color: "var(--video)", Icon: UilPlayCircle },
    { label: "Location", color: "var(--location)", Icon: UilLocationPoint },
    { label: "Schedule", color: "var(--shedule)", Icon: UilSchedule },
  ];

  return (
    <div className="PostShare">
      <img
        src={loggedInUserData?.profilePicture || Profileimage}
        alt="Profile"
      />

      <form className="PostText" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="What's happening"
          aria-label="Post text"
          enterKeyHint="send"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <div className="PostOptions">
          {options.map(({ label, color, Icon, onClick }) => (
            <button
              key={label}
              type="button"
              className="option"
              style={{ color }}
              onClick={onClick}
              aria-label={label}
            >
              <Icon />
              <span className="option-label">{label}</span>
            </button>
          ))}

          <button
            type="submit"
            className="button ps-button"
            disabled={isSubmitting}
          >
            Share
          </button>

          <input
            type="file"
            name="image"
            accept="image/*"
            ref={imageRef}
            onChange={onImageChange}
            hidden
          />
        </div>

        {error && <p className="text-danger">{error}</p>}

        {previewUrl && (
          <div className="previewImage">
            <button
              type="button"
              className="preview-close"
              onClick={clearImage}
              aria-label="Remove image"
            >
              <UilTimes />
            </button>

            <img src={previewUrl} alt="Preview" />
          </div>
        )}
      </form>
    </div>
  );
};

export default PostShare;
