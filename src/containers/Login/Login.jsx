// Standard library imports
import React, { useContext, useState, useRef } from 'react';

// External library imports
import { Form, Formik } from 'formik';

// Internal module imports
import LoginPic from '../../assets/LoginPic.svg';
// import Logo from "../../assets/logo.svg";
import { SET_USER } from '../../constants';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/UserService.js';
import ForgotPassword from './ForgotPassword.jsx';
import { LoginValidation } from '../../validations/Login/LoginValidation.js';
import { useLoader } from '../../hooks/use-loader.hook.jsx';
import { useToast } from '../../context/ToastContext.jsx';

// Css imports
import classes from './Login.module.css';
import { Checkbox } from '../../components/Inputs/Checkbox/Checkbox.jsx';
import { FInput } from '../../components/Inputs/Input/Input.jsx';
import Button from '../../components/Buttons/Button.jsx';
import { AuthService } from '../../services/AuthService.js';

const Login = () => {
    const { showSuccess, showError } = useToast();
    const [startLoader, stopLoader] = useLoader();
    const [modalstate, setModalState] = useState(false);
    const { dispatch: authDispatch } = useContext(AuthContext);
    const dispatchSetUser = (payload) => authDispatch({ type: SET_USER, payload });
    const email = useRef('');

    const handleLogin = (values) => {
        let payload = { ...values };
        AuthService.Login(
            payload,
            () => startLoader('login'),
            handleLoginSuccess,
            handleLoginError,
            () => stopLoader('login')
        );
    };

    const handleLoginSuccess = ({ data }) => {
        console.log(data);
        const {
            success,
            data: { token },
            data: { user },
        } = data;
        console.log({ user, token, success });
        if (success) {
            if (!['super_admin', 'admin', 'user'].includes(user?.userRole)) {
                showError('Invalid User Role!');
            } else {
                dispatchSetUser({ user, token });
                showSuccess('Login Success');
            }
        }
    };

    const handleLoginError = (err) => {
        let data = err && err.response ? err.response.data : null;
        if (data) showError(data.message);
        else showError('Internal server error!');
    };

    const handleOnChange = (event) => {
        if (event.target.id === 'email') email.current = event.target.value;
    };

    return (
        <>
            <div className={classes.Login}>
                <div>
                    <div className={classes.TitleContainer}>
                        <div className={classes.Title}>Lorem Ipsum</div>
                        <div className={classes.Subtitle}>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo fugiat
                            hic rerum consequatur molestias asperiores maiores esse, atque iste,
                            perferendis quaerat deserunt earum reprehenderit aliquam, blanditiis
                            consectetur dolor ex mollitia!
                        </div>
                    </div>
                    <div style={{ display: 'flex' }}>
                        <img className={classes.LoginPic} src={LoginPic} alt="" />
                    </div>
                </div>
                <div></div>
                <div className={classes.LoginContainer}>
                    <div className={classes.LogoWrapper}>
                        {/* <img src={Logo} alt="" /> */} LOGO
                    </div>
                    <div className={classes.LoginForm}>
                        <div className={classes.TitleContainer}>
                            <div className={classes.FormTitle}>Login Please</div>
                            <div className={classes.FormSubtitle}>
                                This is a secure system and you will need to provide your login
                                details to access the site.
                            </div>
                        </div>
                        <div className={classes.SavedUserWrapper}></div>
                        <Formik
                            initialValues={{ email: '', password: '' }}
                            onSubmit={(val) => handleLogin(val)}
                            validationSchema={LoginValidation}
                        >
                            <Form onChange={handleOnChange}>
                                <div className="input-row">
                                    <div className="field-control">
                                        <FInput name="email" id="email" label="Email" />
                                    </div>
                                </div>
                                <div className="input-row">
                                    <div className="field-control">
                                        <FInput
                                            name="password"
                                            id="password"
                                            label="Password"
                                            type="password"
                                        />
                                    </div>
                                </div>

                                <div className="input-row">
                                    <div className={classes.FormForgotAndremember}>
                                        {/* <Checkbox
                      defaultValue={rememberLogin}
                      name="remember"
                      label="Remember Login"
                      onChange={setRememberLogin}
                    /> */}
                                        <div
                                            className={`label ${classes.ForgetPassword}`}
                                            onClick={() => {
                                                setModalState(true);
                                            }}
                                        >
                                            Forgot password?
                                        </div>
                                    </div>
                                </div>
                                <Button label={'Sign In'} style={{ width: '100%' }} />
                            </Form>
                        </Formik>
                    </div>
                </div>
            </div>
            <ForgotPassword
                isOpen={modalstate}
                setOpen={setModalState}
                initialValue={email.current}
            />
        </>
    );
};

export default Login;
