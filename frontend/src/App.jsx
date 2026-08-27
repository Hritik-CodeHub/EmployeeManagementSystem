import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Team from "./pages/Team/Team";
import TeamProfile from "./pages/TeamProfile/TeamProfile";

import { useTeam } from "./context/TeamContext";
import MemberFormModal from "./components/team/MemberFormModal";
import DeleteConfirmModal from "./components/team/DeleteConfirmModal";

function App() {
  const { modalType } = useTeam();
  return (
    <>
      {/* Routes */}
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team/:memberId" element={<TeamProfile />} />
        </Route>
      </Routes>

      {/* Global Modals */}
      {modalType === "add" && <MemberFormModal />}
      {modalType === "edit" && <MemberFormModal />}
      {modalType === "delete" && <DeleteConfirmModal />}
    </>
  );
}

export default App;
