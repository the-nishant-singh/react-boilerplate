// Standard library imports
import React, { useState, useEffect, useRef } from "react";

// External library imports
import { ErrorMessage, Field, Form, Formik } from "formik";

// Internal module imports
import { UserService } from "../../services/UserService";
import { useLoader } from "../../hooks/use-loader.hook";
import {
  ForgetStage2Validation,
  ForgetState1Validation,
} from "../../validations/Login/LoginValidation";
import { useToast } from "../../context/ToastContext.jsx";

// Css imports
import classes from "./Login.module.css";
import { FInput } from "../../components/Inputs/Input/Input.jsx";
import ModalComponent from "../../components/ModalComponent/ModalComponent.jsx";
import Button from "../../components/Buttons/Button.jsx";

const ForgotPassword = ({ initialValue, isOpen, setOpen }) => {
  const { showSuccess, showError } = useToast();
  const [startLoader, stopLoader] = useLoader();
  const [resetEmail, setResetEmail] = useState("");
  const [stage, setStage] = useState(1);
  const [minutes, setMinutes] = useState(2);
  const [seconds, setSeconds] = useState(0);
  const [startTimer, setStartTimer] = useState(null);
  const formikRef = useRef();
  const formikRef2 = useRef();

  useEffect(() => {
    if (startTimer) {
      const interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        }

        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
          } else {
            setSeconds(59);
            setMinutes(minutes - 1);
          }
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [seconds, startTimer]);

  const handleForgotPassword = async (val) => {
    setResetEmail(val.email);
    await UserService.resetPassword(
      val,
      () => {
        startLoader("reset");
      },
      (err) => {
        if (err && err.response) showError(err.response.data.message);
      },
      () => {
        stopLoader("reset");
      }
    );
    showSuccess("OTP sent on your email!");
    setStage(2);
    setStartTimer(Date.now());
  };

  const handleResendOtp = async () => {
    if (minutes === 0 && seconds === 0) {
      await UserService.resendOtp(
        { email: resetEmail },
        () => {
          startLoader("resend");
        },
        (err) => {
          if (err && err.response) showError(err.response.data.message);
        },
        () => {
          stopLoader("resend");
        }
      );
      showSuccess("OTP re-sent on your email!");
      setMinutes(2);
      setSeconds(0);
      setStartTimer(Date.now());
    }
  };

  const handleResetWithOtpOtp = async (val) => {
    await UserService.resetWithOtp(
      { email: resetEmail, ...val },
      () => {
        startLoader("reset-otp");
      },
      (err) => {
        if (err && err.response) showError(err.response.data.message);
      },
      () => {
        stopLoader("reset-otp");
      }
    );
    showSuccess("Passwod reset successfull!");
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setOpen(false);
    setResetEmail("");
    setStartTimer(null);
  };

  const onClose = () => {
    setOpen(false);
    setStage(1)
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      setOpen={onClose}
      header={"Forgot Password"}
      footer={
        <div className="modal-footer btn-container">
          <Button
            label={"Close"}
            type="button"
            severity="secondary"
            onClick={onClose}
          />
          <Button
            label={"Submit"}
            type="submit"
            onClick={() =>
              stage === 1
                ? formikRef.current?.submitForm()
                : formikRef2.current?.submitForm()
            }
          />
        </div>
      }
    >
      <div className={classes.forgotPassword}>
        {stage === 1 ? (
          <Formik
            initialValues={{ email: initialValue }}
            onSubmit={handleForgotPassword}
            validationSchema={ForgetState1Validation}
            innerRef={formikRef}
          >
            {({ errors, touched, values, isValidating, ...props }) => (
              <Form>
                <div className={classes.Form}>
                  <div>
                    <FInput name="email" id="email" label="Email" />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        ) : null}
        {stage === 2 ? (
          <Formik
            initialValues={{ otp: "", confirmNewPassword: "", newPassword: "" }}
            onSubmit={handleResetWithOtpOtp}
            validationSchema={ForgetStage2Validation}
            innerRef={formikRef2}
          >
            {({ errors, touched, values, isValidating, ...props }) => (
              <Form>
                <div className={classes.Form}>
                  <div className="input-row">
                    <div className="field-control">
                      <FInput
                        name="otp"
                        id="otp"
                        label="Enter OTP sent on your email"
                      />
                    </div>
                  </div>
                  <div>
                    <div className={classes.TimerContainer}>
                      {seconds > 0 || minutes > 0 ? (
                        <p className={classes.TimerText}>
                          Time Remaining:{" "}
                          {minutes < 10 ? `0${minutes}` : minutes}:
                          {seconds < 10 ? `0${seconds}` : seconds}
                        </p>
                      ) : (
                        <p className={classes.TimerText}>
                          Didn't recieve code?
                        </p>
                      )}
                      <a
                        className={classes.ResendText}
                        onClick={handleResendOtp}
                        style={{
                          color:
                            seconds > 0 || minutes > 0
                              ? "var(--gray-700)"
                              : "var(--primary-color)",
                        }}
                      >
                        Resend OTP
                      </a>
                    </div>
                  </div>
                  <div className="input-row">
                    <div className="field-control">
                      <FInput
                        type="password"
                        name="newPassword"
                        id="newPassword"
                        label="Enter New Passowrd"
                      />
                    </div>
                  </div>
                  <div className="input-row">
                    <div className="field-control">
                      <FInput
                        type="password"
                        name="confirmNewPassword"
                        id="confirmNewPassword"
                        label="Confirm New Passowrd"
                      />
                    </div>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        ) : null}
      </div>
    </ModalComponent>
  );
};

export default ForgotPassword;
