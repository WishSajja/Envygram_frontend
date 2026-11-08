import { useState } from "react";
import "./InfoCard.css";
import { UilPen } from "@iconscout/react-unicons";
import ProfileModal from "../ProfileModal/ProfileModal";
import { useDisclosure } from "@mantine/hooks";

const InfoCard = () => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <div className="InfoCard">
        <div className="infoHead">
          <h4>Your Info</h4>
          <div>
            <UilPen width="2rem" height="1.2rem" onClick={open} />
            <ProfileModal Opened={opened} close={close} open={open} />
          </div>
        </div>
        <div className="info">
          <span>
            <b>Status </b>
          </span>
          <span>In relation</span>
        </div>
        <div className="info">
          <span>
            <b>Lives </b>
          </span>
          <span>Mbarara</span>
        </div>
        <div className="info">
          <span>
            <b>Works at </b>
          </span>
          <span>Next Tech</span>
        </div>

        <button className="button logout-button">Logout</button>
      </div>
    </>
  );
};

export default InfoCard;
