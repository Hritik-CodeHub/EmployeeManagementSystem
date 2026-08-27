import { useTeam } from "../../context/TeamContext";

const TeamSearch = () => {
  const { search, setSearch } = useTeam();

  return (
    <input
      className="border px-3 py-2 rounded w-64"
      placeholder="Search by name/email/phone"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default TeamSearch;
