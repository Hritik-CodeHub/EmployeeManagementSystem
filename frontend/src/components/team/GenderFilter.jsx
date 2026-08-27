import { useTeam } from "../../context/TeamContext";

const GenderFilter = () => {
  const { gender, setGender } = useTeam();

  return (
    <select
      className="border px-3 py-2 rounded"
      value={gender}
      onChange={(e) => setGender(e.target.value)}
    >
      <option value="">All</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
    </select>
  );
};

export default GenderFilter;
