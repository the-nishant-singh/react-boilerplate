import React, { use, useContext, useRef } from 'react';
import ModalComponent from '../../../components/ModalComponent/ModalComponent';
import Button from '../../../components/Buttons/Button';
import { useLoader } from '../../../hooks';
import { useToast } from '../../../context/ToastContext';
import { Form, Formik } from 'formik';
import { FInput } from '../../../components/Inputs/Input/Input';
import { FPhoneNumberComponent } from '../../../components/PhoneNumberComponent/PhoneNumberComponent';
import { UserService } from '../../../services/UserService';
import { EditProfileValidation } from '../../../validations/User/ProfileValidation';
import { AuthContext } from '../../../context/AuthContext';
import { SET_USER } from '../../../constants';
import _ from 'lodash';

const EditProfileModal = ({ isOpen, setOpen }) => {
    const [startLoader, stopLoader] = useLoader();
    const { showSuccess, showError } = useToast();
    const formikRef = useRef();
    const { state, dispatch: authDispatch } = useContext(AuthContext);
    const dispatchSetUser = (payload) => authDispatch({ type: SET_USER, payload });
    const user = _.get(state, 'user', {});

    const handleSubmit = (values) => {
        UserService.EditProfile(
            values,
            startLoader,
            handleUpdateUserProfileSuccess,
            handleError,
            stopLoader
        );
    };

    const handleUpdateUserProfileSuccess = () => {
        showSuccess('Profile updated successfully!');
        refreshProfile();
        setOpen(false);
    };

    const refreshProfile = () => {
        UserService.Profile(
            () => startLoader('profilefetch'),
            handleRefresh,
            handleError,
            () => stopLoader('profilefetch')
        );
    };

    const handleRefresh = ({ data }) => {
        dispatchSetUser({ user: data.data });
    };

    const handleError = (err) => {
        if (err && err.response) showError(err.response.data.message);
    };

    return (
        <ModalComponent
            isOpen={isOpen}
            setOpen={setOpen}
            header={'Update Profile'}
            footer={
                <div className="modal-footer btn-container">
                    <Button
                        label={'Close'}
                        type="button"
                        severity="secondary"
                        onClick={() => setOpen(false)}
                    />
                    <Button
                        label={'Submit'}
                        type="submit"
                        onClick={() => formikRef.current?.submitForm()}
                    />
                </div>
            }
        >
            <div style={{ width: '25vw' }}>
                <Formik
                    initialValues={{
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        phoneCountryCode: user.phoneCountryCode
                    }}
                    onSubmit={handleSubmit}
                    validationSchema={EditProfileValidation}
                    innerRef={formikRef}
                >
                    <Form>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput name="name" id="name" label="Name" required />
                            </div>
                        </div>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput name="email" id="email" label="Email" required />
                            </div>
                        </div>
                        <div className="input-row">
                            <div className="field-control">
                                <FPhoneNumberComponent
                                    phoneName="phone"
                                    countryCodeName="phoneCountryCode"
                                    label={'Phone'}
                                    required
                                />
                            </div>
                        </div>
                    </Form>
                </Formik>
            </div>
        </ModalComponent>
    );
};

export default EditProfileModal;
