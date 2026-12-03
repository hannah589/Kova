//custom axios in api file
import api from "./api";

function getAllUsers(){
  return api.get( "/auth/users");
};

function register(data){
  return api.post( "/auth/register", data);
};

function login(data){
  return api.post("/auth/login", data);
};

const authAPI = {
  getAllUsers, 
  register,
  login,
}

export default authAPI;