// Standard library imports
import { useContext, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { get as lodashGet } from 'lodash';

// Internal module imports
import { PROTECTED_ROUTES } from '../../routes/Routes';
import NotFound from '../ErrorPages/NotFound.jsx';
import { AuthContext } from '../../context/AuthContext';
import Typography from '../../components/Typography/Typography.jsx';
import { Checkbox } from '../../components/Inputs/Checkbox/Checkbox.jsx';
import { ThemeContext } from '../../context/ThemeContext.jsx';

// Css module imports
import classes from './MainContainer.module.css';
import Menu from '../../components/Menu/Menu.jsx';
import { SET_THEME } from '../../constants.jsx';
import EditProfileModal from './ModalComponent/Editprofile.jsx';
import UpdatePasswordModal from './ModalComponent/UpdatePassword.jsx';

const MainContainer = ({ title }) => {
    const { state } = useContext(AuthContext);
    const { state: themeState, dispatch } = useContext(ThemeContext);
    const userName = lodashGet(state, ['user', 'name']);
    const [editProfileModal, setEditProfileModal] = useState(false);
    const [updatePasswordModal, setUpdatePasswordModal] = useState(false);

    const getProfileDetails = () => {
        return (
            <div className={classes.ProfilePreview}>
                <div className={classes.ProfileImageWrapper}>
                    {userName?.split(' ').length > 0
                        ? `${lodashGet(userName?.split(' '), [0, 0])}${lodashGet(userName?.split(' '), [1, 0])}`
                        : `${lodashGet(userName, [0])}${lodashGet(userName, [1])}`}
                </div>
            </div>
        );
    };

    const handleThemeChange = (value) => {
        const theme = value ? 'dark' : 'light';
        dispatch({ type: SET_THEME, payload: theme });
    };

    return (
        <>
            <div>
                <div className={classes.NavBar}>
                    <div className={classes.NavBarStart}>
                        <Typography content={title} />
                    </div>
                    <div className={classes.NavBarEnd}>
                        <Menu
                            menuButton={getProfileDetails()}
                            items={[
                                {
                                    template: (
                                        <div className={classes.MenuWrapper}>
                                            <div>
                                                <Typography content={`Hey, ${state?.user?.name}`} />
                                                <div>User Role: {state?.user?.userRole}</div>
                                            </div>
                                        </div>
                                    ),
                                },
                                {
                                    separator: true,
                                },
                                {
                                    template: (
                                        <div className={classes.MenuWrapper}>
                                            <div>Dark Mode</div>
                                            <Checkbox
                                                name={'darkMode'}
                                                defaultValue={lodashGet(
                                                    themeState,
                                                    'currentTheme',
                                                    ''
                                                ).includes('dark')}
                                                onChange={handleThemeChange}
                                            />
                                        </div>
                                    ),
                                },
                                {
                                    separator: true,
                                },
                                {
                                    template: (
                                        <div className={classes.MenuWrapper} onClick={() => setEditProfileModal(true)}>
                                            <div>Update Profile</div>
                                        </div>
                                    ),
                                },
                                {
                                    separator: true,
                                },
                                {
                                    template: (
                                        <div className={classes.MenuWrapper} onClick={() => setUpdatePasswordModal(true)}>
                                            <div>Update Password</div>
                                        </div>
                                    ),
                                },
                            ]}
                        />
                    </div>
                </div>
                <div className={classes.DashBoard}>
                    <Routes>
                        {PROTECTED_ROUTES.map((route) => (
                            <Route
                                key={route.url}
                                path={route.url}
                                element={<route.component cId={route.id} />}
                            />
                        ))}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
                <EditProfileModal setOpen={setEditProfileModal} isOpen={editProfileModal}/>
                <UpdatePasswordModal setOpen={setUpdatePasswordModal} isOpen={updatePasswordModal}/>
            </div>
        </>
    );
};

export default MainContainer;
