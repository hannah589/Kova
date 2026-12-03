import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function AdminRoute() {
  const { isAdmin } = useAuth();
  const location = useLocation();

  return isAdmin ? <Outlet /> : 
  <Navigate 
    to="/" 
    state={{from: location}}
    replace 
  />;
}

export default AdminRoute;
