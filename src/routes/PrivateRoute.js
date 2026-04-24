import React from "react";
//import { Route, Redirect } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// const PrivateRoute = ({ component: Component, ...rest }) => {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

//   return (
//     <Route
//       {...rest}
//       render={(props) =>
//         isAuthenticated ? <Component {...props} /> : <Redirect to="/" />
//       }
//     />
//   );
// };

const PrivateRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? children : <Navigate to="/" />;
};

export default PrivateRoute;
