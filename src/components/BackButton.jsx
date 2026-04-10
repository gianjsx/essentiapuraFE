import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const BackButton = () => {
  return (
    <div className="BackBContent">
      <Link to={"/"}>
        <ArrowLeft className="BackB" />
      </Link>
    </div>
  );
};

export default BackButton;
