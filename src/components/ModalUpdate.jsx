import FormAdmin from "../components/FormAdmin";
import { usePerfum } from "../context/ContextPerfum";

const ModalUpdate = ({ setIsModalOpen, setModalUpdate, perfumeID }) => {
  const { findWithID } = usePerfum();
  {
    var perfumTOUD = findWithID(perfumeID);
  }
  return (
    <FormAdmin
      setIsModalOpen={setIsModalOpen}
      setModalUpdate={setModalUpdate}
      perfumTOUD={perfumTOUD}
    />
  );
};

export default ModalUpdate;
