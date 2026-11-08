import { Modal } from "@mantine/core";
import PostShare from "../PostShare/PostShare";

interface ProfileModalProps {
  Opened: boolean;
  close: () => void;
  open: () => void;
}

const ShareModal = ({ Opened, close, open }: ProfileModalProps) => {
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
        <PostShare />
      </Modal>
    </>
  );
};

export default ShareModal;
