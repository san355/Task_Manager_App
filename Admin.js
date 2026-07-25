import { useEffect, useState } from "react";
import API from "../api";

function Admin() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    loadUsers();

  }, []);

  const loadUsers = async () => {

    const res = await API.get("/admin/users");

    setUsers(res.data);

  };

  return (

    <div className="container">

      <h2>Admin Dashboard</h2>

      <table>

        <thead>

          <tr>

            <th>Name</th>

            <th>Email</th>

            <th>Total Tasks</th>

            <th>Tasks</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user._id}>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>{user.tasks.length}</td>

              <td>

                {user.tasks.map((task) => (

                  <div key={task._id}>

                    <b>{task.title}</b>

                    <br />

                    {task.description}

                    <br />

                    <span>{task.status}</span>

                    <hr />

                  </div>

                ))}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Admin;