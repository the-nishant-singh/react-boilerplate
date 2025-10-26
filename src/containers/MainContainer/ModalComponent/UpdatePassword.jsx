import React, { useRef } from 'react';
import { useLoader } from '../../../hooks';
import { useToast } from '../../../context/ToastContext';
import ModalComponent from '../../../components/ModalComponent/ModalComponent';
import Button from '../../../components/Buttons/Button';
import { Form, Formik } from 'formik';
import { UpdatePasswordValidation } from '../../../validations/User/ProfileValidation';
import { UserService } from '../../../services/UserService';
import { FInput } from '../../../components/Inputs/Input/Input';

const UpdatePasswordModal = ({ isOpen, setOpen }) => {
    const [startLoader, stopLoader] = useLoader();
    const { showSuccess, showError } = useToast();
    const formikRef = useRef();

    const handleSubmit = (values) => {
        UserService.UpdatePassword(values, startLoader, handleSuccess, handleError, stopLoader);
    };

    const handleSuccess = () => {
        showSuccess('Password updated successfully!');
        setOpen(false);
    };

    const handleError = (err) => {
        if (err && err.response) showError(err.response.data.message);
    };

    return (
        <ModalComponent
            isOpen={isOpen}
            setOpen={setOpen}
            header={'Update Password'}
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
                        currentPassword: '',
                        newPassword: '',
                        confirmNewPassword: '',
                    }}
                    validationSchema={UpdatePasswordValidation}
                    onSubmit={handleSubmit}
                    innerRef={formikRef}
                >
                    <Form>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput
                                    name="currentPassword"
                                    id="currentPassword"
                                    label="Current Password"
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput
                                    name="newPassword"
                                    id="newPassword"
                                    label="New Password"
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput
                                    name="confirmNewPassword"
                                    id="confirmNewPassword"
                                    label="Confirm New Password"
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

export default UpdatePasswordModal;
