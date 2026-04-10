import { createPortal } from "react-dom";
const Modal = ({ isOpen, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="modalDiv">
      <div className="modalContent">
        <div>{children}</div>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default Modal;
