import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const AuthRedirect = ({ children }) => {
  const token = Cookies.get("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthRedirect;