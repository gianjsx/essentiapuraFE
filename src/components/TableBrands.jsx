import { usePerfum } from "../context/ContextPerfum";
import { notify } from "../utils/utils";

const TableBrands = () => {
  const { brands, deleteBrand, getBrands } = usePerfum();

  return (
    <div className="ContentTableBrand">
      <table className="tableBrand">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Imagen</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {brands &&
            brands.brand.map((bra) => (
              <tr key={bra._id}>
                <td>{bra.name}</td>
                <td>
                  <img className="imgTable" src={bra.imageURL} alt="" />
                </td>
                <td>
                  <button
                    onClick={async () => {
                      const res = await deleteBrand(bra._id);
                      if (!res.ok) {
                        return notify(res.message, false);
                      }
                      getBrands();
                      notify(res.message, true);
                    }}
                    className="btnDelete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableBrands;
