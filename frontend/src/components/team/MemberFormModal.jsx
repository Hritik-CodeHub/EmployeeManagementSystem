import Modal from "../model/Model";
import { useTeam } from "../../context/TeamContext";
import axios from "axios";
import { useState, useEffect } from "react";

const API_BASE = `${import.meta.env.VITE_BACKEND_URL}/team`;

const MemberFormModal = () => {
  const { closeModal, selectedMember, setMembers } = useTeam();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "male"
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedMember) {
      setForm({
        name: selectedMember.name || "",
        email: selectedMember.email || "",
        phone: selectedMember.phone || "",
        gender: selectedMember.gender || "male"
      });
    } else {
      setForm({
        name: "",
        email: "",
        phone: "",
        gender: "male"
      });
    }
  }, [selectedMember]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (selectedMember) {
        const res = await axios.put(
          `${API_BASE}/${selectedMember._id}`,
          form
        );
        setMembers(prev =>
          prev.map(m => m._id === selectedMember._id ? res.data.data : m)
        );
      } else {
        const res = await axios.post(API_BASE, form);
        setMembers(prev => [res.data.data, ...prev]);
      }
      closeModal();
    } catch (error) {
      console.error("Error saving member:", error);
      alert(error.response?.data?.message || "Error saving member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal onClose={closeModal}>
      <h3 className="text-lg font-semibold mb-4">
        {selectedMember ? "Edit Member" : "Add Member"}
      </h3>

      <form onSubmit={handleSubmit}>
        {["name", "email", "phone"].map(field => (
          <input
            key={field}
            type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            className="border p-2 w-full mb-2 rounded"
            value={form[field]}
            onChange={e => setForm({ ...form, [field]: e.target.value })}
            required
          />
        ))}

        <select
          className="border p-2 w-full mb-4 rounded"
          value={form.gender}
          onChange={e => setForm({ ...form, gender: e.target.value })}
          required
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded flex-1 hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={closeModal}
            className="border px-4 py-2 rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default MemberFormModal;
