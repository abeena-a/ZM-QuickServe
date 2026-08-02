import { Link } from "react-router-dom";
import HeroImage from "../../assets/HeroImage.png";

function Home() {
  return (
    <div className="items-center">
      <Link to="/register">
        <img
          src={HeroImage}
          alt="Image of Hero Section"
          className="w-1000 pt-4"
        />
      </Link>
    </div>
  );
}

export default Home;
