import { useParams } from "react-router-dom";
import CardsPerfums from "../components/CardsPerfums";
import BackButton from "../components/BackButton";
import Brands from "../components/Brands";

const About = () => {
  let params = useParams();
  // console.log(params.brand);
  return (
    <div className="brandContainer">
      <Brands></Brands>
      <div className="perfumsConatiner2">
        <BackButton />
        <CardsPerfums params={params.brand} />
      </div>
    </div>
  );
};

export default About;
