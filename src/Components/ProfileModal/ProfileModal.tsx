import { Modal } from "@mantine/core";
import "./ProfileModal.css";
interface ProfileModalProps {
  Opened: boolean;
  close: () => void;
  open: () => void;
}

const ProfileModal = ({ Opened, close, open }: ProfileModalProps) => {
  return (
    <Modal
      opened={Opened}
      onClose={close}
      size="55%"
      zIndex={3000}
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      <div className="profile-modal">
        <h2>Your info</h2>

        <form
          className="profile-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="input-row">
            <input type="text" placeholder="First Name" name="firstname" />

            <input type="text" placeholder="Last Name" name="lastname" />
          </div>

          <input type="text" placeholder="Works at" name="worksat" />

          <div className="input-row">
            <input type="text" placeholder="Lives in" name="livesin" />

            <input type="text" placeholder="Country" name="country" />
          </div>

          <input type="text" placeholder="Relationship Status" name="status" />

          <div className="image-row">
            <div className="image-input">
              <label htmlFor="profile-image">Profile Image</label>

              <input
                type="file"
                id="profile-image"
                name="profileImg"
                accept="image/*"
              />
            </div>

            <div className="image-input">
              <label htmlFor="cover-image">Cover Image</label>

              <input
                type="file"
                id="cover-image"
                name="coverImg"
                accept="image/*"
              />
            </div>
          </div>

          <button className="update-btn" type="submit">
            Update
          </button>
        </form>
      </div>
    </Modal>
  );
};

export default ProfileModal;
