const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[400px] p-6 relative">
        <button
          onClick={onClose}
          className="absolute right-3 top-2 text-gray-500"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
