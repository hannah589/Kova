import axios from "axios";

// create custom Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api"
});

// attach JWT authentication token to requests, to identify auth users
export function setHeaderToken() {

  // get jwt token and save in local Storage
  const token = localStorage.getItem("token");

  // if token exists, attach auth header
  // axios will automatically include this header in the request
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    // no token exists, remove the token
    delete api.defaults.headers.common["Authorization"];
  }
}

// run function to check the user has a token or attach token to header when API loads
setHeaderToken();
// still call this function after login and logout, so the header stay in sync with the user state

export default api;
