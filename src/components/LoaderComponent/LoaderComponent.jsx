import React, { useContext, useEffect } from "react";
import { LoaderContext } from "../../context/LoaderContext";
// import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";
import { ProgressSpinner } from "primereact/progressspinner";
import classes from "./LoaderComponent.module.css";

const LoaderComponent = () => {
  const { state } = useContext(LoaderContext);
  const isLoading = state.loading?.length > 0;

  // useEffect(() => {
  //     const targetElement = document.getElementById('root');
  //     if (isLoading) {
  //         disableBodyScroll(targetElement);
  //     } else {
  //         enableBodyScroll(targetElement);
  //     }
  // }, [isLoading]);

  return isLoading ? (
    <div className={classes.LoaderParent}>
      <ProgressSpinner />
    </div>
  ) : null;
};

export default LoaderComponent;
