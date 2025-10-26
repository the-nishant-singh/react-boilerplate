const getParamsValue = ({ curValue, options, defaultValue = null }) => {
    const isValid = options.find((i) => i.value === curValue);
    if (isValid) {
        return curValue;
    }
    return defaultValue ? defaultValue : curValue;
};

export { getParamsValue };