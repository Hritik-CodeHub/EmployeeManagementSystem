import TeamSearch from "../../components/team/TeamSearch";
import GenderFilter from "../../components/team/GenderFilter";
import TeamTable from "../../components/team/TeamTable";
import { useTeam } from "../../context/TeamContext";

const Team = () => {
  const { openModal } = useTeam();
  
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Team</h2>

      <div className="flex gap-3 mb-4">
        <TeamSearch />
        <GenderFilter />
        <button 
          onClick={() => openModal("add")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Member
        </button>
      </div>

      <TeamTable />
    </div>
  );
};

export default Team;
