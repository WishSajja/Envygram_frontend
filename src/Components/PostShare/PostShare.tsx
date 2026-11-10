import "./PostShare.css";
import Profileimage from "../../img/profileImg.jpg";
import {
  UilScenery,
  UilPlayCircle,
  UilLocationPoint,
  UilSchedule,
  UilTimes,
} from "@iconscout/react-unicons";
import { useEffect, useRef, useState, type ChangeEvent } from "react";

const PostShare = () => {
  const [previewUrl, setPreviewUrl] = useState("");
  const imageRef = useRef<HTMLInputElement | null>(null);

  // // free the temporary preview URL when it changes or the component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const onImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setPreviewUrl(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setPreviewUrl("");
    // reset the input so the same file can be picked again
    if (imageRef.current) imageRef.current.value = "";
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
      <img src={Profileimage} alt="Profile" />

      <div className="PostText">
        <input
          type="text"
          placeholder="What's happening"
          aria-label="Post text"
          enterKeyHint="send"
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

          <button type="button" className="button ps-button">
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
      </div>
    </div>
  );
};

export default PostShare;
