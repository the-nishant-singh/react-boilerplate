// Standard library imports

// External library imports
import { InputSwitch } from 'primereact/inputswitch';
import { useField } from 'formik';
// Internal module imports

export const FToggleButton = ({ label, required = false, size = 'small', ...props }) => {
    const [field, meta, helpers] = useField(props);
    const { value } = field;
    const { setValue, setTouched } = helpers;

    return (
        <div>
            {label && (
                <label htmlFor={props.id || props.name} className="label">
                    {label} {required && <span className="label-error">*</span>}
                </label>
            )}
            <InputSwitch
                checked={value}
                onChange={(e) => setValue(e.value)}
                onBlur={() => setTouched(true)}
                size={size}
                {...field}
                {...props}
            />
            {meta.touched && meta.error && (
                <label className="label label-error">{meta.error}</label>
            )}
        </div>
    );
};

export const ToggleButton = ({ label, value, required = false, size = 'small', ...props }) => {
    const handleChange = (e) => {
        onChange && onChange(e);
    };

    return (
        <div>
            {label && (
                <label htmlFor={props.id || props.name} className="label">
                    {label} {required && <span className="label-error">*</span>}
                </label>
            )}
            <InputSwitch
                size={size}
                checked={value}
                onChange={(e) => handleChange(e.value)}
                {...props}
            />
        </div>
    );
};
