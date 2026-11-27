// import { Navigate } from "react-router";
// const PrivateRoute = ({ children, isAuth }) => {
//   return isAuth ? children : <Navigate to="/login" replace />;
// };
// export default PrivateRoute;

import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const isAuth = localStorage.getItem("isAuth") === "true";

  return isAuth ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
