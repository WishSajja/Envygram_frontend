import { Modal } from "@mantine/core";
import PostShare from "../PostShare/PostShare";
import { useContext } from "react";
import { UserContext } from "../../context/usercontext";

interface ShareModalProps {
  Opened: boolean;
  close: () => void;
  open?: () => void;
}

const ShareModal = ({ Opened, close }: ShareModalProps) => {
  const { setRefreshKey } = useContext(UserContext);

  const handlePostCreated = () => {
    setRefreshKey((previous: number) => previous + 1);
    close();
  };

  return (
    <Modal
      opened={Opened}
      onClose={close}
      centered
      size="min(680px, 94vw)"
      p={{ base: "sm", sm: "lg" }}
      radius="md"
      zIndex={3000}
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
      styles={{
        content: {
          maxHeight: "92dvh",
          overflowY: "auto",
        },
        header: {
          paddingBottom: 4,
        },
      }}
    >
      <PostShare onPostCreated={handlePostCreated} />
    </Modal>
  );
};

export default ShareModal;
