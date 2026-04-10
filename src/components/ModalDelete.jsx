const ModalDelete = ({
  setIsModalOpen,
  deletePerfum,
  perfumeID,
  setModalDelete,
  getPerfums,
  notify,
}) => {
  return (
    <div className="modalContentContent">
      <h1 className="modalText">¿Seguro que quieres borrar esto?</h1>
      <div className="modalBtn">
        <button
          className="btnUpdate"
          onClick={() => {
            setIsModalOpen(false);
            setModalDelete(false);
          }}
        >
          Cancelar
        </button>
        <button
          className="btnDelete"
          onClick={async () => {
            const res = await deletePerfum(perfumeID);
            if (!res.ok) {
              setIsModalOpen(false);
              setModalDelete(false);
              return notify("Error tratando de borrar perfume", false);
            }
            setIsModalOpen(false);
            setModalDelete(false);
            getPerfums();
            notify("Perfume Borrado con exito", true);
            return;
          }}
        >
          Sí, borrar
        </button>
      </div>
    </div>
  );
};

export default ModalDelete;
