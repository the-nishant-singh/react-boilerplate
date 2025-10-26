import * as yup from "yup";
import { ERRORS, phoneRegExp } from "../../utils/validationHelper";

export const CreateUserValidation = yup.object().shape({
  name: yup.string().required(ERRORS.required),
  email: yup.string().email(ERRORS.email).required(ERRORS.required),
  phone: yup.string().matches(phoneRegExp, ERRORS.phone).required(ERRORS.required),
  phoneCountryCode: yup.string().required(ERRORS.required),
  password: yup.string().required(ERRORS.required).min(8),
  userRole: yup.string().required(ERRORS.required),
});

export const UpdateUserValidation = yup.object().shape({
  name: yup.string().required(ERRORS.required),
  email: yup.string().email(ERRORS.email).required(ERRORS.required),
  phone: yup.string().matches(phoneRegExp, ERRORS.phone).required(ERRORS.required),
  phoneCountryCode: yup.string().required(ERRORS.required),
  password: yup.string().min(8).nullable(),
  userRole: yup.string().required(ERRORS.required),
});