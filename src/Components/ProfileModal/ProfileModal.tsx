import { useEffect, useRef, useState } from "react";
import { Modal } from "@mantine/core";
import { Upload } from "lucide-react";
import "./ProfileModal.css";
import { updateProfile } from "../../services/userService";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

interface ProfileModalProps {
  Opened: boolean;
  close: () => void;
  open?: () => void;
}

const optionalText = (fieldName: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) => value === "" || value.length >= 2,
      `${fieldName} must be at least 2 characters`,
    )
    .optional();

const imageSchema = z
  .instanceof(File)
  .nullable()
  .optional()
  .refine(
    (file) => !file || file.size <= 5 * 1024 * 1024,
    "Image must not exceed 5 MB",
  )
  .refine(
    (file) =>
      !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type),
    "Only JPG, PNG and WebP images are allowed",
  );

export const profileSchema = z.object({
  firstName: optionalText("First name"),
  lastName: optionalText("Last name"),
  occupation: optionalText("Occupation"),
  worksAt: optionalText("Workplace"),
  livesIn: optionalText("Location"),
  country: optionalText("Country"),
  relationshipStatus: optionalText("Relationship status"),

  profileImage: imageSchema,
  coverImage: imageSchema,
});

export type ProfileFormData = z.infer<typeof profileSchema>;

interface ImageDropzoneProps {
  id: string;
  label: string;
  hint: string;
  value: File | null | undefined;
  onChange: (file: File | null) => void;
  onBlur: () => void;
  error?: string;
}

const ImageDropzone = ({
  id,
  label,
  hint,
  value,
  onChange,
  onBlur,
  error,
}: ImageDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(value);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [value]);

  const handleFileSelect = (file: File | null) => {
    onChange(file);
    onBlur();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const droppedFile = event.dataTransfer.files?.[0] ?? null;
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only-file-input"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0] ?? null;
          handleFileSelect(file);
          event.currentTarget.value = "";
        }}
      />

      {previewUrl && value ? (
        <div className={`upload-preview-box ${error ? "has-error" : ""}`}>
          <img
            src={previewUrl}
            alt={`${label} preview`}
            className="upload-preview-img"
          />

          <div className="upload-preview-footer">
            <span className="upload-preview-filename" title={value.name}>
              {value.name}
            </span>

            <div className="upload-preview-actions">
              <button
                type="button"
                className="upload-action-btn"
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </button>
              <button
                type="button"
                className="upload-action-btn upload-action-btn--remove"
                onClick={() => handleFileSelect(null)}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label={`Upload ${label}`}
          className={`upload-box ${isDragging ? "is-dragging" : ""} ${error ? "has-error" : ""}`}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <Upload size={26} strokeWidth={2} className="upload-box-icon" />
          <span className="upload-box-title">Upload Image</span>
          <span className="upload-box-hint">{hint}</span>
        </div>
      )}

      {error && <p className="text-danger">{error}</p>}
    </div>
  );
};

const ProfileModal = ({ Opened, close }: ProfileModalProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      occupation: "",
      worksAt: "",
      livesIn: "",
      country: "",
      relationshipStatus: "",
      profileImage: null,
      coverImage: null,
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    try {
      await updateProfile(data);
      close();
    } catch (error) {
      console.error("Profile update failed:", error);
    }
  };

  return (
    <Modal
      opened={Opened}
      onClose={close}
      centered
      size="min(720px, 94vw)"
      p={{ base: "md", sm: "xl" }}
      radius="md"
      zIndex={3000}
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      <div className="profile-modal">
        <h2>Your info</h2>

        <form className="profile-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-grid">
            {/* Row 1: Name */}
            <div className="input-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                type="text"
                placeholder="First Name"
                {...register("firstName")}
              />
              {errors.firstName && (
                <p className="text-danger">{errors.firstName.message}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                type="text"
                placeholder="Last Name"
                {...register("lastName")}
              />
              {errors.lastName && (
                <p className="text-danger">{errors.lastName.message}</p>
              )}
            </div>

            {/* Row 2: Work */}
            <div className="input-group">
              <label htmlFor="occupation">Occupation</label>
              <input
                id="occupation"
                type="text"
                placeholder="Occupation"
                {...register("occupation")}
              />
              {errors.occupation && (
                <p className="text-danger">{errors.occupation.message}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="worksAt">Works at</label>
              <input
                id="worksAt"
                type="text"
                placeholder="Works at"
                {...register("worksAt")}
              />
              {errors.worksAt && (
                <p className="text-danger">{errors.worksAt.message}</p>
              )}
            </div>

            {/* Row 3: Location */}
            <div className="input-group">
              <label htmlFor="livesIn">Lives in</label>
              <input
                id="livesIn"
                type="text"
                placeholder="Lives in"
                {...register("livesIn")}
              />
              {errors.livesIn && (
                <p className="text-danger">{errors.livesIn.message}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="country">Country</label>
              <input
                id="country"
                type="text"
                placeholder="Country"
                {...register("country")}
              />
              {errors.country && (
                <p className="text-danger">{errors.country.message}</p>
              )}
            </div>

            {/* Row 4: Relationship Status */}
            <div className="input-group input-group--full">
              <label htmlFor="relationshipStatus">Relationship Status</label>
              <input
                id="relationshipStatus"
                type="text"
                placeholder="Relationship Status"
                {...register("relationshipStatus")}
              />
              {errors.relationshipStatus && (
                <p className="text-danger">
                  {errors.relationshipStatus.message}
                </p>
              )}
            </div>

            {/* Row 5: Clean Dashed Upload Boxes */}
            <Controller
              name="profileImage"
              control={control}
              render={({ field: { value, onChange, onBlur } }) => (
                <ImageDropzone
                  id="profile-image"
                  label="Profile Image"
                  hint="JPG, PNG, WebP up to 5 MB"
                  value={value}
                  onChange={onChange}
                  onBlur={onBlur}
                  error={errors.profileImage?.message}
                />
              )}
            />

            <Controller
              name="coverImage"
              control={control}
              render={({ field: { value, onChange, onBlur } }) => (
                <ImageDropzone
                  id="cover-image"
                  label="Cover Image"
                  hint="JPG, PNG, WebP up to 5 MB"
                  value={value}
                  onChange={onChange}
                  onBlur={onBlur}
                  error={errors.coverImage?.message}
                />
              )}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={close}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              className="update-btn"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default ProfileModal;
