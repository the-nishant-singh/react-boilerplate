import React, { useEffect, useContext, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar.jsx";
import { PROTECTED_ROUTES } from "../routes/Routes";
// import { get as lodashGet } from "lodash";
import { AuthContext } from "../context/AuthContext";
import MainContainer from "../containers/MainContainer/MainContainer.jsx";

const getActiveRoute = () => {
  const curRoute = PROTECTED_ROUTES.slice()
    .reverse()
    .find((route) => window.location.pathname.includes(route.url));
  return curRoute?.name;
};

const PublicLayout = () => {
  const location = useLocation();
  const [activeRoute, setActiveRoute] = useState(getActiveRoute());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div>
      <div className="main-content">
        <div>
          <Sidebar active={activeRoute} setActive={setActiveRoute} />
        </div>
        <div style={{ height: "100vh", overflowY: "auto", flexGrow: 1 }}>
          <Routes>
            <Route
              path="*"
              element={
                <MainContainer title={activeRoute} setActive={setActiveRoute} />
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default PublicLayout;
