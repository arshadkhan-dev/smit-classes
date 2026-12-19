import profilePic from "./assets/photo.png.png";
import "./Card.css";
function Card() {
  return (
    <>
      <div className="card">
        <img className="profile" src={profilePic} alt="Profile Pic" />
        <h2 className="title">Arshad Khan</h2>
        <p className="description">
          I create responsive website. Contact me for a professional website.
        </p>
      </div>
    </>
  );
}

export default Card;
