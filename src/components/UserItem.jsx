function UserItem({ user }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <strong>{user.name}</strong> — {user.email}
    </div>
  );
}

export default UserItem;