import "./TrendCard.css";
import { TrendData } from "../../Data/TrendData";

const TrendCard = () => {
  return (
    <>
      <div className="TrendCard">
        <h3>Trends For You</h3>
        {TrendData.map((trend, index) => (
          <div className="trend">
            <span>#{trend.name}</span>
            <span>{trend.shares} shares</span>
          </div>
        ))}
      </div>
    </>
  );
};
export default TrendCard;
