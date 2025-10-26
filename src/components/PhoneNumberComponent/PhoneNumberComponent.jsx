import { Dropdown } from 'primereact/dropdown';
import { useField } from 'formik';
import { COUNTRY_CODES } from '../../constants';
import { InputText } from 'primereact/inputtext';

const getCountryCodeDropdownOptions = () => {
    return COUNTRY_CODES.map((detail) => ({
        // label: `${detail.dial_code} ${detail.name}`,
        label: `${detail.dial_code}`,
        value: detail.dial_code,
    }));
};

export const FPhoneNumberComponent = ({
    label,
    required,
    countryCodeName,
    phoneName,
    size,
    ...props
}) => {
    const countryCodeOptions = getCountryCodeDropdownOptions();
    const [countryField, countryMeta, countryHelpers] = useField(countryCodeName);
    const [phoneField, phoneMeta, phoneHelpers] = useField(phoneName);

    // const onCountryCodeChange = (e) => {
    //     countryHelpers.setValue(e.value);
    //     props.onCountryCodeChange && props.onCountryCodeChange(e.value);
    // };

    // const onPhoneChange = (e) => {
    //     phoneHelpers.setValue(e.target.value);
    //     props.onPhoneChange && props.onPhoneChange(e.target.value);
    // };

    return (
        <div>
            {label && (
                <label htmlFor={props.id || props.name} className="label">
                    {label} {required && <span className="label-error">*</span>}
                </label>
            )}
            <div className="p-inputgroup w-full">
                <Dropdown
                    {...countryField}
                    // value={values}
                    options={countryCodeOptions}
                    // onChange={onCountryCodeChange}
                    placeholder="Select"
                    // style={{ width: '30px', borderRight: 'none' }}
                    style={{ flex: '0 0 40%', borderRight: 'none' }}
                    className={`${
                        (countryMeta.touched && countryMeta.error) ||
                        (phoneMeta.touched && phoneMeta.error)
                            ? 'p-invalid'
                            : ''
                    }`}
                    filter
                />

                <InputText
                    {...phoneField}
                    type="text"
                    inputMode="numeric"
                    placeholder="Phone Number"
                    style={{ borderLeft: 'none' }}
                    className={`${
                        (countryMeta.touched && countryMeta.error) ||
                        (phoneMeta.touched && phoneMeta.error)
                            ? 'p-invalid'
                            : ''
                    }`}
                />
            </div>

            {(countryMeta.touched && countryMeta.error) ||
            (phoneMeta.touched && phoneMeta.error) ? (
                <label className="label label-error">{countryMeta.error || phoneMeta.error}</label>
            ) : (
                ''
            )}
        </div>
    );
};
