import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const TeamProfile = () => {
  const { memberId } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/team/${memberId}`);
        setMember(res.data.data);
      } catch (error) {
        console.error("Error fetching member:", error);
        alert("Member not found");
        navigate("/team");
      } finally {
        setLoading(false);
      }
    };
    if (memberId) {
      fetchMember();
    }
  }, [memberId, navigate]);

  if (loading) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">Team Member Profile</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (!member) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">Team Member Profile</h2>
        <p>Member not found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <button
          onClick={() => navigate("/team")}
          className="text-blue-600 hover:text-blue-800 mb-4"
        >
          ← Back to Team
        </button>
      </div>
      
      <h2 className="text-xl font-semibold mb-4">Team Member Profile</h2>

      <div className="bg-white p-6 rounded shadow">
        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Name</p>
            <p className="text-lg font-semibold">{member.name}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="text-lg">{member.email}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="text-lg">{member.phone}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Gender</p>
            <p className="text-lg capitalize">{member.gender}</p>
          </div>
          {member.team && (
            <div>
              <p className="text-gray-500 text-sm">Team</p>
              <p className="text-lg">{member.team.name || "N/A"}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamProfile;
