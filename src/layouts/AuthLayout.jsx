// Standard library imports
import { useContext } from "react";

// External library imports
import { Navigate, Route, Routes } from "react-router-dom";

// Internal module imports
import Login from "../containers/Login/Login";
import { AuthContext } from "../context/AuthContext";

const AuthLayout = () => {
  const { state } = useContext(AuthContext);
  if (state.isAuthorized) {
    return <Navigate to={"/"} replace />;
  }

  return (
    <Routes>
      <Route path="/login/:id" element={<Login />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AuthLayout;
