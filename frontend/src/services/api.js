import axios from "axios";

const API = axios.create({
    baseURL:"http://localhost:3000/api"
})

export const getAllUsers = (page = 1, limit = 5, sortBy = 'id', sortOrder = 'DESC')=> 
    API.get(`/users?page=${page}&limit=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}`);
export const createUser = (data)=> API.post("/users",data);
export const deleteUser = (id)=> API.delete(`/users/${id}`);
export const exportUsers = (ids)=> API.post("/users/export",{ids},{responseType:"blob"});