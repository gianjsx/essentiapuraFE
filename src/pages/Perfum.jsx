import { useEffect } from "react";
import { usePerfum } from "../context/ContextPerfum";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

const Perfum = () => {
  let params = useParams();
  const { perfumes, loading } = usePerfum();
  let perfumFound = perfumes?.perfums.filter(
    (perfum) => perfum._id === params.id
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <BackButton />
      {perfumFound && (
        <div className="divContent">
          <div className="divIamge1">
            <img
              className="image1"
              src={`${perfumFound[0]?.imageURL}`}
              alt=""
            />
          </div>
          <div className="divText">
            <div className="perfInfo">
              <h1 className="perfName">{perfumFound[0].name}</h1>
              <h1 className="perfBrand">{perfumFound[0].brand}</h1>
            </div>
            <div className="perfPrincing">
              {perfumFound[0].is100ml && (
                <h1>
                  Botella de 100ML:{" "}
                  <span className="perfPri">
                    L.{Number(perfumFound[0].price).toLocaleString("en-US")}
                  </span>
                </h1>
              )}
              {perfumFound[0].isDecant && (
                <h1>
                  Decant 5ml:{" "}
                  <span className="perfPri">
                    L.
                    {Number(perfumFound[0].priceDecant).toLocaleString("en-US")}
                  </span>
                </h1>
              )}
            </div>
            <h1 className="perfDesp">{perfumFound[0].description}</h1>
            <div>
              <div className="divPerfumeNotes">
                <h1 className="perfumeNotes">Notas Salida:</h1>
                <h1> {perfumFound[0].topNotes}</h1>
              </div>
              <div className="divPerfumeNotes">
                <h1 className="perfumeNotes">Notas Corazon:</h1>
                <h1> {perfumFound[0].middleNotes}</h1>
              </div>
              <div className="divPerfumeNotes">
                <h1 className="perfumeNotes">Notas Base:</h1>
                <h1> {perfumFound[0].baseNotes}</h1>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Perfum;
