//import context define in context
import { AuthContext } from "./AuthContext";
import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; //decodes jwt token
import { setHeaderToken } from "../api/api";

export function AuthProvider({ children }) {
  // store logged in user data = user object: user data
  const [user, setUser] = useState(null);
  // state to set jwt token
  const [token, setToken] = useState(null);

  // check the logged in user has a token, when the app first loads
  useEffect(() => {
    getLoggedInUser();
  }, []);

  // save user and token after login or registration
  async function saveAuth(data) {
    // save the user's jwt token in localStorage
    const { user, token } = data;
    //store token in local storage
    localStorage.setItem("token", token);
    //attach token to the API request header
    setHeaderToken();
    setUser(user);
    setToken(token);
  }

  // check whether the user is logged in and has a token
  async function getLoggedInUser() {
    try {
      //get token from header
      const token = localStorage.getItem("token");
      //if no token return null
      if (!token) return null;
      //if no token. jwtDecode will throw an error.
      //attach existing token to api request header
      setHeaderToken();
      // decode the user info
      const decodedUser = jwtDecode(token);
      setToken(token);
      setUser(decodedUser);
      console.log("user logged in")
    } catch (error) {
      // invalid token, cleat authentication 
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
      setHeaderToken();
    }
  }

  // Clear user and token after logout
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setHeaderToken();
    console.log("User logged-out - AuthContext");
  }

  //return reusable state and functions
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAdmin: user?.isAdmin === true,
        saveAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
