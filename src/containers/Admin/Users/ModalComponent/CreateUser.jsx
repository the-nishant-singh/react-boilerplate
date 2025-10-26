import React, { useRef } from 'react';
import ModalComponent from '../../../../components/ModalComponent/ModalComponent';
import Button from '../../../../components/Buttons/Button';
import { Form, Formik } from 'formik';
import { FInput } from '../../../../components/Inputs/Input/Input';
import { FPhoneNumberComponent } from '../../../../components/PhoneNumberComponent/PhoneNumberComponent';
import { FDropdown } from '../../../../components/Dropdown/Dropdown';
import { AdminUserService } from '../../../../services/UserService';
import { useLoader } from '../../../../hooks';
import { useToast } from '../../../../context/ToastContext';
import {
    CreateUserValidation,
    UpdateUserValidation,
} from '../../../../validations/Admin/Uservalidation';

const USER_ROLE_OPTIONS = [
    {
        label: 'User',
        value: 'user',
    },
    {
        label: 'Admin',
        value: 'admin',
    },
];

const getInitialValues = (editData) => {
    const values = {
        name: '',
        email: '',
        phone: '',
        phoneCountryCode: '',
        password: null,
        userRole: '',
    };
    if (editData?.id) {
        values.name = editData.name;
        values.email = editData.email;
        values.phone = editData.phone;
        values.phoneCountryCode = editData.phoneCountryCode;
        values.userRole = editData.userRole;
    }
    return values;
};

const CreateUserModal = ({ isOpen, setOpen, editData = {}, setRefresh }) => {
    const [startLoader, stopLoader] = useLoader();
    const { showSuccess, showError } = useToast();
    const initialValues = getInitialValues(editData);
    const formikRef = useRef();

    const handleSubmit = (values) => {
        if (editData?.id) {
            AdminUserService.Update(
                editData.id,
                values,
                () => startLoader('update'),
                handleSuccess,
                handleError,
                () => stopLoader('update')
            );
        } else {
            AdminUserService.Create(
                values,
                () => startLoader('create'),
                handleSuccess,
                handleError,
                () => stopLoader('create')
            );
        }
    };

    const handleSuccess = () => {
        setOpen(false);
        setRefresh(Date.now());
        showSuccess(`User ${editData.id ? 'updated' : 'created'}!`);
    };

    const handleError = (err) => {
        if (err && err.response) showError(err.response.data.message);
    };

    return (
        <ModalComponent
            isOpen={isOpen}
            setOpen={setOpen}
            header={editData ? 'Edit User' : 'Create User'}
            footer={
                <div className="modal-footer btn-container">
                    <Button label={'Close'} type="button" severity="secondary" onClick={setOpen} />
                    <Button
                        label={'Submit'}
                        type="submit"
                        onClick={() => formikRef.current?.submitForm()}
                    />
                </div>
            }
        >
            <div>
                <Formik
                    initialValues={initialValues}
                    onSubmit={handleSubmit}
                    validationSchema={editData?.id ? UpdateUserValidation : CreateUserValidation}
                    innerRef={formikRef}
                >
                    <Form>
                        <div className="input-row">
                            <div className="field-control">
                                <FInput name="name" id="name" label="Name" required />
                            </div>
                            <div className="field-control">
                                <FDropdown
                                    options={USER_ROLE_OPTIONS}
                                    name={'userRole'}
                                    label={'User Role'}
                                    required
                                    filter={false}
                                />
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
                            <div className="field-control">
                                <FInput
                                    name="password"
                                    id="password"
                                    label="Password"
                                    required={editData?.id ? false : true}
                                />
                            </div>
                        </div>
                    </Form>
                </Formik>
            </div>
        </ModalComponent>
    );
};

export default CreateUserModal;
