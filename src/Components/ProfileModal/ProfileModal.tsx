import { useDisclosure } from "@mantine/hooks";
import { Modal, Button } from "@mantine/core";

interface ProfileModalProps {
  Opened: boolean;
  close: () => void;
  open: () => void;
}

const ProfileModal = ({ Opened, close, open }: ProfileModalProps) => {
  return (
    <>
      <Modal
        opened={Opened}
        onClose={close}
        // title="Authentication"
        size="55%"
        zIndex={3000}
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <form className="infoForm">
          <h3>Your Info</h3>

          <div>
            <input
              type="text"
              placeholder="First Name"
              className="infoInput"
              name="firstname"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="infoInput"
              name="lastname"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Works at"
              className="infoInput"
              name="worksat"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Lives in"
              className="infoInput"
              name="livesin"
            />
            <input
              type="text"
              placeholder="Country"
              className="infoInput"
              name="Country"
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Relationship status"
              className="infoInput"
              name="status"
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Relationship status"
              className="infoInput"
              name="status"
            />
          </div>

          <div>
            <div>
              Profile Image
              <input type="file" name="profileImg" />
              Cover Image
              <input type="file" name="coverImg" />
            </div>
          </div>

          <button className="button infoButton">share</button>
        </form>
      </Modal>
    </>
  );
};

export default ProfileModal;
