import axios from 'axios';

export const getUsers = () => axios.get('http://localhost:5000/api/users');
export const createUser = (data) => axios.post('http://localhost:5000/api/users', data);

axios.get('http://localhost:5000/api/users')