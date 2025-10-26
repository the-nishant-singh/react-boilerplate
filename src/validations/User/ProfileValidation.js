import * as yup from 'yup';
import { ERRORS, phoneRegExp } from '../../utils/validationHelper';

export const EditProfileValidation = yup.object().shape({
    name: yup.string().required(ERRORS.required),
    email: yup.string().email(ERRORS.email).required(ERRORS.required),
    phone: yup.string().matches(phoneRegExp, ERRORS.phone).required(ERRORS.required),
    phoneCountryCode: yup.string().required(ERRORS.required),
});

export const UpdatePasswordValidation = yup.object().shape({
    currentPassword: yup.string().required(ERRORS.required),
    newPassword: yup.string().required(ERRORS.required).min(8).max(40),
    confirmNewPassword: yup
        .string()
        .oneOf([yup.ref('newPassword')], "Passwords don't match!")
        .required(ERRORS.required),
});
