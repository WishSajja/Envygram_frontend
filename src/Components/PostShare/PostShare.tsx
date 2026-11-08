import "./PostShare.css";
import Profileimage from "../../img/profileImg.jpg";
import { UilScenery } from "@iconscout/react-unicons";
import { UilPlayCircle } from "@iconscout/react-unicons";
import { UilLocationPoint } from "@iconscout/react-unicons";
import { UilSchedule } from "@iconscout/react-unicons";
import { UilTimes } from "@iconscout/react-unicons";
import { useRef, useState } from "react";

const PostShare = () => {
  const [image, setImage] = useState({ image: "" });
  const ImageRef = useRef<HTMLInputElement | null>(null);

  const onImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      let img = event.target.files[0];
      setImage({
        image: URL.createObjectURL(img),
      });
    }
  };
  return (
    <>
      <div className="PostShare">
        <img src={Profileimage} alt="Profile" />
        <div className="PostText">
          <div>
            <input type="text" placeholder="What's happening" />
          </div>
          <div className="PostOptions">
            <div
              className="option"
              style={{ color: "var(--photo)" }}
              onClick={() => ImageRef.current?.click()}
            >
              <UilScenery />
              Photo
            </div>
            <div className="option" style={{ color: "var(--video)" }}>
              <UilPlayCircle />
              Video
            </div>
            <div className="option" style={{ color: "var(--location)" }}>
              <UilLocationPoint />
              Location
            </div>
            <div className="option" style={{ color: "var(--shedule)" }}>
              <UilSchedule />
              Schedule
            </div>
            <button className="button ps-button">Share</button>
            <div className="d-none">
              <input
                type="file"
                name="image"
                accept="image/*"
                ref={ImageRef}
                onChange={onImageChange}
              />
            </div>
          </div>
          {image.image && (
            <div className="previewImage">
              <UilTimes onClick={() => setImage({ image: "" })} />
              <img src={image.image} alt="Preview" />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default PostShare;
