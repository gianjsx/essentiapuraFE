import { Link, useLocation } from "react-router-dom";
import { usePerfum } from "../context/ContextPerfum";

const Brands = () => {
  const location = useLocation();

  const { loading, brands } = usePerfum();
  return (
    <div className="brands">
      {loading && <h1>Loading...</h1>}
      {brands &&
        brands.brand.map((bran) => (
          <Link
            key={bran._id}
            to={`/brand/${bran.name}`}
            className={
              decodeURIComponent(location.pathname) === `/brand/${bran.name}`
                ? "active-link"
                : ""
            }
          >
            <img className="brands-image" src={bran.imageURL} alt="" />
          </Link>
        ))}
    </div>
  );
};

export default Brands;
