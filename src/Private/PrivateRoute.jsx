
import { use } from "react";
import { Navigate, useLocation } from "react-router";


import { valueConText } from "../LayOuts/HomeLayOut";
import Loading from "../Pages/Loading";

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(valueConText);
  const location = useLocation();

  if (loading) return <Loading />;

  if (user) return children;

  return <Navigate to="/login" state={{ from: location }} replace />;

};
export default PrivateRoute;
