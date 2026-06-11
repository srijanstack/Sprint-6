import { useContext } from "react";
import { UserContext } from "../Contexts/UserContext";
import { Navigate } from "react-router-dom";

function AuthRoute({ children }) {
  const { user } = useContext(UserContext);
  
  if (!user || user.auth === "GUEST" || !user.auth) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default AuthRoute;
