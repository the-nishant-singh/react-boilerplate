import { Dropdown as PrimeDropdown } from 'primereact/dropdown';
import { useField } from 'formik';
import classes from './Dropdown.module.css';

export const FDropdown = ({ label, options, required, filter = true, ...props }) => {
    const [field, meta, helpers] = useField(props);
    const { value } = field;
    const { setValue, setTouched } = helpers;

    const onChange = (e) => {
        setValue(e.value);
        props.onChange && props.onChange(e.value);
    };

    return (
        <div>
            {label && (
                <label htmlFor={props.id || props.name} className="label">
                    {label} {required && <span className="label-error">*</span>}
                </label>
            )}
            <PrimeDropdown
                id={props.id || props.name}
                value={value}
                options={options}
                onBlur={() => setTouched(true)}
                onChange={(e) => onChange(e)}
                checkmark
                placeholder={props.placeholder || 'Select'}
                filter={filter}
                className={`w-full ${meta.touched && meta.error ? 'p-invalid' : ''}`}
                onFocus={() => helpers.setTouched && helpers.setTouched(true)}
            />
            {meta.touched && meta.error && (
                <label className="label label-error">{meta.error}</label>
            )}
        </div>
    );
};

export const Dropdown = ({ label, options, required, defaultValue, ...props }) => {
    const onChange = (e) => {
        props.onChange && props.onChange(e.value);
    };

    return (
        <div>
            {label && (
                <label htmlFor={props.id || props.name} className="label">
                    {label} {required && <span className="label-error">*</span>}
                </label>
            )}
            <PrimeDropdown
                value={defaultValue}
                options={options}
                onChange={(e) => onChange(e)}
                checkmark
                placeholder={props.placeholder || 'Select'}
                filter
                className={`w-full`}
            />
        </div>
    );
};
