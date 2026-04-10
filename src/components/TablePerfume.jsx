import SearchBar from "./SearchBar";
import { usePerfum } from "../context/ContextPerfum";
import Modal from "./Modal";
import { useState } from "react";
import ModalDelete from "./ModalDelete";
import ModalUpdate from "./ModalUpdate";
import { notify } from "../utils/utils";

const TablePerfume = () => {
  const { loading, perfumes, deletePerfum, getPerfums } = usePerfum();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [perfumeID, setPerfumeID] = useState();
  const [modalDelete, setModalDelete] = useState();
  const [modalUpdate, setModalUpdate] = useState();

  return (
    <div className="TableContent">
      <h1 className="TableTitle">Tabla de Perfumes</h1>
      <SearchBar />
      <table className="tablePerf">
        <thead>
          <tr>
            <th>Perfume Name</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {perfumes?.perfums.map((perf) => (
            <tr key={perf._id}>
              <td className="tdName">{perf.name}</td>
              <td className="tdActions">
                <button
                  className="btnUpdate"
                  onClick={() => {
                    setModalUpdate(true);
                    setIsModalOpen(true);
                    setPerfumeID(perf._id);
                  }}
                >
                  UPDATE
                </button>
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    setModalDelete(true);
                    setPerfumeID(perf._id);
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
      <Modal isOpen={isModalOpen}>
        {modalDelete && (
          <ModalDelete
            setIsModalOpen={setIsModalOpen}
            deletePerfum={deletePerfum}
            perfumeID={perfumeID}
            getPerfums={getPerfums}
            setModalDelete={setModalDelete}
            notify={notify}
          />
        )}
        {modalUpdate && (
          <ModalUpdate
            setIsModalOpen={setIsModalOpen}
            setModalUpdate={setModalUpdate}
            perfumeID={perfumeID}
          />
        )}
      </Modal>
    </div>
  );
};

export default TablePerfume;
