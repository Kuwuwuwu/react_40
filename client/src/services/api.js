import axios from 'axios';

export const getUsers = async () => {
  const res = await axios.get('http://localhost:5000/api/users');
  return res.data;
};