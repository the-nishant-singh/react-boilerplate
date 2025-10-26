import React from "react";
import { useNavigate } from "react-router-dom";
import classes from "./ErrorPage.module.css";
import LostIcon from "../../assets/lost.svg";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className={classes.Container}>
        <div>
          <img src={LostIcon} alt="" />
        </div>
        <div className={classes.Title}>Oops! License Not Found</div>
        <div className={classes.Subtitle}>
          Contact the Administrator to get license{" "}
          <span className={classes.Email}>admin@example.com</span>
        </div>
        <div className={classes.Button}>
          <button className="btn-primary" onClick={() => navigate("/")}>
            Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
