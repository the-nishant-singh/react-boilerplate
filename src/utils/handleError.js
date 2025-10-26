export const handleError = (showError, err) => {
    let data = err && err.response ? err.response.data : null;
    if (data) showError(data.message);
    else showError("Internal server error!");
};