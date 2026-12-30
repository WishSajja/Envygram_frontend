import "./RightSide.css";
import Home from "../../img/home.png";
import TrendCard from "../TrendCard/TrendCard";
import { useDisclosure } from "@mantine/hooks";
import ShareModal from "../ShareModal/ShareModal";
import { useNavigate } from "react-router";
import { Bell, Bolt, MessageSquareText } from "lucide-react";
import { Tooltip } from "@mantine/core";

const RightSide = () => {
  // console.log(import.meta.env.ENVYGRAM_API_URL); // Log the API URL to the console
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();

  return (
    <>
      <div className="RightSide">
        <div className="navIcons">
          <Tooltip label="Home" withArrow position="bottom" color="#93918fcb">
            <img
              className="navIcon"
              src={Home}
              alt=""
              onClick={() => navigate("/")}
            />
          </Tooltip>
          <Tooltip
            label="Settings"
            withArrow
            position="bottom"
            color="#93918fcb"
          >
            <Bolt />
          </Tooltip>

          <Tooltip
            label="Notifications"
            withArrow
            position="bottom"
            color="#93918fcb"
          >
            <Bell />
          </Tooltip>

          <Tooltip
            label="Messages"
            withArrow
            position="bottom"
            color="#93918fcb"
          >
            <MessageSquareText
              onClick={() => navigate("/chat", { replace: false })}
            />
          </Tooltip>
        </div>
        <TrendCard />

        <button className="button r-button" onClick={open}>
          share
        </button>
        <ShareModal Opened={opened} open={open} close={close} />
      </div>
    </>
  );
};
export default RightSide;
