import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data));
  }, []);

  const addUser = async () => {
    const res = await axios.post("http://localhost:5000/api/users", { name, email: `${name}@test.com` });
    setUsers([...users, res.data]);
    setName("");
  };

  return (
    <div>
      <h1>Users</h1>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={addUser}>Add</button>
      <ul>
        {users.map(u => <li key={u._id}>{u.name}</li>)}
      </ul>
    </div>
  );
}

export default App;