import useFetch from "../hooks/useFetch";
import CardPerfum from "./CardPerfum";
import { Link } from "react-router-dom";
import { usePerfum } from "../context/ContextPerfum";

const Perfums = ({ params }) => {
  const { perfumes, loading } = usePerfum();
  let perfumFounf;
  if (params) {
    perfumFounf = perfumes?.perfums.filter(
      (perfum) => perfum.brand === params && perfum.isActive === true
    );
  } else {
    perfumFounf = perfumes?.perfums.filter(
      (perfum) => perfum.isActive === true
    );
  }
  return (
    <div className="cards">
      {loading && <h1>Loading...</h1>}

      {perfumFounf &&
        perfumFounf.map((perfum) => (
          <Link key={perfum._id} to={`/perfum/${perfum._id}`}>
            <CardPerfum key={perfum._id} perfum={perfum} />
          </Link>
        ))}
    </div>
  );
};

export default Perfums;
