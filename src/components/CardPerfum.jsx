const Perfum = ({ perfum }) => {
  return (
    <>
      {perfum && (
        <div className="card">
          <div className="cardImage">
            <img
              className="image-container"
              src={`${perfum.imageURL}`}
              alt=""
            />
          </div>
          <div className="cardText">
            <h1 className="cardName">{perfum.name}</h1>
            <h1 className="cardBrand">{perfum.brand}</h1>
            {perfum.is100ml && (
              <div className="divPricess">
                <h1 className="cardPrice">100ml: </h1>
                <h1 className="decantPrice">
                  L {Number(perfum.price).toLocaleString("en-US")}
                </h1>
              </div>
            )}
            {perfum.isDecant && (
              <div className="divPricess">
                <h1 className="cardPrice">Decant 5ml: </h1>
                <h1 className="decantPrice">
                  L {Number(perfum.priceDecant).toLocaleString("en-US")}
                </h1>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Perfum;
