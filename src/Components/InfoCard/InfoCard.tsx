import "./InfoCard.css";
import {
  UilPen,
  UilMapMarker, // Lives in / Location pin icon
  UilBriefcaseAlt, // Works at / Briefcase icon
} from "@iconscout/react-unicons";
import ProfileModal from "../ProfileModal/ProfileModal";
import { useDisclosure } from "@mantine/hooks";
import { clearTokens } from "../../services/authTokens";
import { useContext } from "react";
import { UserContext } from "../../context/usercontext";
import { logoutUser } from "../../services/authService";
import { PersonsHoldingHands } from "lucide-react";

const InfoCard = () => {
  const { loggedInUserData, setloggedInUserData } = useContext(UserContext);

  const [opened, { open, close }] = useDisclosure(false);
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      clearTokens();
      setloggedInUserData(null);
    }
  };

  return (
    <>
      <div className="InfoCard">
        <div className="infoHead">
          <h4>Your Info</h4>
          <button
            className="edit-icon-btn"
            onClick={open}
            aria-label="Edit Profile"
          >
            <UilPen width="1.1rem" height="1.1rem" />
          </button>
          <ProfileModal Opened={opened} close={close} open={open} />
        </div>

        <div className="infoList">
          <div className="infoRow">
            <div className="iconContainer statusIcon">
              <PersonsHoldingHands size="20" />
            </div>
            <div className="infoContent">
              <span className="infoLabel">Status</span>
              <span className="infoValue">
                {loggedInUserData?.relationshipStatus || "Not specified"}
              </span>
            </div>
          </div>

          <div className="infoRow">
            <div className="iconContainer livesIcon">
              <UilMapMarker size="20" />
            </div>
            <div className="infoContent">
              <span className="infoLabel">Lives</span>
              <span className="infoValue">
                {loggedInUserData?.livesIn || "Not specified"}
              </span>
            </div>
          </div>

          <div className="infoRow">
            <div className="iconContainer worksIcon">
              <UilBriefcaseAlt size="20" />
            </div>
            <div className="infoContent">
              <span className="infoLabel">Works at</span>
              <span className="infoValue">
                {loggedInUserData?.worksAt || "Not specified"}
              </span>
            </div>
          </div>
        </div>

        <button className="button logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </>
  );
};

export default InfoCard;
