import React, { useEffect, useState } from "react";
import { createUser, getUserById, updateUser } from "../services/userService";
import { useNavigate, useParams } from "react-router-dom";

function UserForm() {
  const [user, setUser] = useState({
    userName: "",
    userPassword: "",
    userPhoneNo: "",
    userStatus: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getUserById(id).then((res) => setUser(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      updateUser(id, user).then(() => navigate("/"));
    } else {
      createUser(user).then(() => navigate("/"));
    }
  };

  return (
    <div>
      <h2>{id ? "Edit User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="userName"
          placeholder="Name"
          value={user.userName}
          onChange={handleChange}
          required
        />

        <input
          name="userPassword"
          placeholder="Password"
          value={user.userPassword}
          onChange={handleChange}
          required
        />

        <input
          name="userPhoneNo"
          placeholder="Phone"
          value={user.userPhoneNo}
          onChange={handleChange}
          required
        />

        <input
          name="userStatus"
          placeholder="Status"
          value={user.userStatus}
          onChange={handleChange}
          required
        />

        <button type="submit">Save</button>
        <button type="button" onClick={() => navigate("/")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default UserForm;