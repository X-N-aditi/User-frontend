import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../services/userService";
import { useNavigate } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getAllUsers().then((res) => setUsers(res.data));
  };

  const handleDelete = (id) => {
    deleteUser(id).then(() => loadUsers());
  };

  return (
    <div>
      <h2>User List</h2>
      <button onClick={() => navigate("/add")}>Add User</button>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.userId}>
              <td>{u.userName}</td>
              <td>{u.userPhoneNo}</td>
              <td>{u.userStatus}</td>
              <td>
                <button onClick={() => navigate(`/edit/${u.userId}`)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(u.userId)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;