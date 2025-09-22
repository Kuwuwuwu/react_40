import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import UserItem from './UserItem';

function Users() {
  const { users } = useContext(UserContext);

  return (
    <div>
      <h2>Список користувачів</h2>
      {users.map(user => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Users;