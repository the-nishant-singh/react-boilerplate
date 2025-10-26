// Standard library imports
import { useContext, useEffect } from 'react';

// External library imports
import { Routes, Route } from 'react-router-dom';
import { get as lodashGet } from 'lodash';

// Internal module imports
import AuthLayout from './layouts/AuthLayout';
import { useLoader } from './hooks/use-loader.hook';
import { AuthContext } from './context/AuthContext';
import { REMOVE_USER, SET_USER } from './constants';
import { useToast } from './context/ToastContext';
import { UserService } from './services/UserService';

import PublicLayout from './layouts/PublicLayout';
import { PrivateRoute } from './routes/PrivateRoute';

export default function App() {
    const { showError } = useToast();
    const [startLoader, stopLoader] = useLoader();
    const { dispatch: authDispatch } = useContext(AuthContext);
    const dispatchSetUser = (payload) => authDispatch({ type: SET_USER, payload });
    const removeUser = (payload) => authDispatch({ type: REMOVE_USER });

    useEffect(() => {
        verifyUser();
    }, []);

    const verifyUser = async () => {
        UserService.Profile(
            () => startLoader('verifyUser'),
            handleVerifySuccess,
            handleVerifyError,
            () => stopLoader('verifyUser')
        );
    };

    useEffect(() => {
        startLoader('firstLoad');
        let timer1 = setTimeout(() => stopLoader('firstLoad'), 1000);
        return () => {
            clearTimeout(timer1);
        };
    }, []);

    const handleVerifySuccess = ({ data }) => {
        if (data.success) {
            dispatchSetUser({ user: data.data });
        }
    };

    const handleVerifyError = (err) => {
        removeUser();
        const message = err && err.response ? err.response.data.message : '';
        if (message && message !== 'jwt malformed') {
            showError(message);
        }
    };

    return (
        <div className="App">
            <Routes>
                {/* Public Auth Routes */}
                <Route path="/auth/*" element={<AuthLayout />} />

                {/* Protected Routes */}
                <Route element={<PrivateRoute />}>
                    <Route path="/*" element={<PublicLayout />} />
                </Route>
            </Routes>
        </div>
    );
}
