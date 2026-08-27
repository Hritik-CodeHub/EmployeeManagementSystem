import { createContext, useContext, useState, useEffect, useRef } from "react";
import axios from "axios";

const TeamContext = createContext();

// const API_BASE = "http://localhost:3000/api/team";

export const TeamProvider = ({ children }) => {
  const [members, setMembers] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");

  const [modalType, setModalType] = useState(null); // add | edit | delete
  const [selectedMember, setSelectedMember] = useState(null);

  const searchRef = useRef(search);
  const genderRef = useRef(gender);
  searchRef.current = search;
  genderRef.current = gender;

  //  Fetch members (infinite scroll)
  const fetchMembers = async (reset = false, currentPage = null) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const pageToUse = currentPage !== null ? currentPage : (reset ? 1 : page);
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/team/paginated?page=${pageToUse}&limit=10&search=${searchRef.current}&gender=${genderRef.current}`
      );

      if (reset) {
        setMembers(res.data.data);
        setPage(2);
      } else {
        setMembers(prev => [...prev, ...res.data.data]);
        setPage(prev => prev + 1);
      }
      setHasMore(res.data.hasMore || false);
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setLoading(false);
    }
  };

  // Reset and fetch when search or gender changes
  useEffect(() => {
    setMembers([]);
    setPage(1);
    setHasMore(true);
    fetchMembers(true, 1);
  }, [search, gender]);

  // Initial load
  useEffect(() => {
    fetchMembers(true, 1);
  }, []);

  const openModal = (type, member = null) => {
    setModalType(type);
    setSelectedMember(member);
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedMember(null);
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchMembers(false);
    }
  };

  return (
    <TeamContext.Provider value={{
      members,
      setMembers,
      page,
      setPage,
      hasMore,
      search,
      setSearch,
      gender,
      setGender,
      modalType,
      openModal,
      closeModal,
      selectedMember,
      loadMore,
      loading,
      fetchMembers
    }}>
      {children}
    </TeamContext.Provider>
  );
};

export const useTeam = () => useContext(TeamContext);
