import axios from "axios";

const API = "https://crud-backend-nestjs-jwm4.onrender.com/users";

export const getUsers = () => axios.get(API);
export const createUser = (data) => axios.post(API, data);
export const updateUser = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteUser = (id) => axios.delete(`${API}/${id}`);