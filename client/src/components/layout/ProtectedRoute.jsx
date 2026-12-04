import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
//import { toast } from 'sonner';

function ProtectedRoute() {
  //useLocation: returns the location where the user previous came from
  const { user } = useAuth();
  const location = useLocation();

  return user ? (
    <Outlet />
  ) : (
    <Navigate
      to="/signin"
      state={{
        from: location,
        message: "Please sign in to continue.",
      }}
      replace
    />
  );
}

export default ProtectedRoute;
