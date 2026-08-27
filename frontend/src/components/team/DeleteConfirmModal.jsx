import Modal from "../model/Model";
import { useTeam } from "../../context/TeamContext";
import axios from "axios";
import { useState } from "react";

// const API_BASE = "http://localhost:3000/api/team";

const DeleteConfirmModal = () => {
  const { selectedMember, closeModal, setMembers } = useTeam();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!selectedMember) return;
    
    setLoading(true);
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/team/${selectedMember._id}`);
      setMembers(prev => prev.filter(m => m._id !== selectedMember._id));
      closeModal();
    } catch (error) {
      console.error("Error deleting member:", error);
      alert(error.response?.data?.message || "Error deleting member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal onClose={closeModal}>
      <h3 className="text-lg font-semibold mb-4">
        Delete Member?
      </h3>

      <p className="mb-4 text-gray-600">
        Are you sure you want to delete <b>{selectedMember?.name}</b>?
      </p>

      <div className="flex gap-3">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
        <button
          onClick={closeModal}
          disabled={loading}
          className="border px-4 py-2 rounded hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
