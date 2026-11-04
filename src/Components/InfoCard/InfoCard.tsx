import "./InfoCard.css";
import { UilPen } from "@iconscout/react-unicons";
const InfoCard = () => {
  return (
    <>
      <div className="InfoCard">
        <div className="infoHead">
          <h4>Your Info</h4>
          <div>
            <UilPen width="2rem" height="1.2rem" />
          </div>
        </div>
        <div className="info">
          <span>
            <b>status </b>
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
