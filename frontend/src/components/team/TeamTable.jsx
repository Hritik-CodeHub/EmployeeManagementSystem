import { useTeam } from "../../context/TeamContext";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";

const TeamTable = () => {
  const { members, hasMore, loadMore, openModal } = useTeam();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <div style={{ maxHeight: '600px', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={members.length}
          next={loadMore}
          hasMore={hasMore}
          loader={<div className="text-center p-4">Loading...</div>}
        >
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="p-3 text-left border-b">Name</th>
                <th className="p-3 text-left border-b">Email</th>
                <th className="p-3 text-left border-b">Phone</th>
                <th className="p-3 text-left border-b">Gender</th>
                <th className="p-3 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No members found
                  </td>
                </tr>
              ) : (
                members.map(m => (
                  <tr 
                    key={m._id} 
                    className="border-t hover:bg-gray-50 cursor-pointer"
                    onClick={() => navigate(`/team/${m._id}`)}
                  >
                    <td className="p-3">{m.name}</td>
                    <td className="p-3">{m.email}</td>
                    <td className="p-3">{m.phone}</td>
                    <td className="p-3 capitalize">{m.gender}</td>
                    <td className="p-3">
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => openModal("edit", m)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => openModal("delete", m)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default TeamTable;
