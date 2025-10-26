import React from 'react';
import { useHistory } from 'react-router-dom';
import classes from './ErrorPage.module.css';
import LostIcon from '../../assets/lost.svg';

const UnAuthorized = () => {
    const history = useHistory();
    return (
        <div className={classes.Container}>
            <div>
                <img src={LostIcon} alt="" />
            </div>
            <div className={classes.Title}>Oops! You are not authorized to access this!</div>
            <div className={classes.Subtitle}>
                Please Contact the Administrator <br /> <span className={classes.Email}>admin@example.com</span>
            </div>
            <div className={classes.Button}>
                <button className="btn-primary" onClick={() => history.push('/')}>
                    Home
                </button>
            </div>
        </div>
    );
};

export default UnAuthorized;
