import classes from './Sidebar.module.css';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { PROTECTED_ROUTES } from '../../routes/Routes';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ControlledMenu, MenuItem, useClick } from '@szhsin/react-menu';
import { UilAngleRight } from '@iconscout/react-unicons';
import { UserService } from '../../services/UserService';
import { REMOVE_USER } from '../../constants';
import { useLoader } from '../../hooks';
import _ from 'lodash';
import { useToast } from '../../context/ToastContext';
import { UilSignout } from '@iconscout/react-unicons';
import IconComponent from '../Icon/Icon';
import Menu from '../Menu/Menu';

const Sidebar = ({ active, setActive }) => {
    const { showSuccess } = useToast();
    const { dispatch: authDispatch } = useContext(AuthContext);
    const [startLoader, stopLoader] = useLoader();
    const [mouseHover, setMouseHover] = useState(false);
    const [timer, setTimer] = useState(null);
    const navigate = useNavigate();

    const processedFilterRoutes = [];

    PROTECTED_ROUTES.forEach((route) => {
        processedFilterRoutes.push(route);
    });

    const handleMouseOver = () => {
        if (!mouseHover && !timer) {
            setTimer(
                setTimeout(() => {
                    setMouseHover(true);
                }, 500)
            );
        }
    };

    const handleMouseOut = () => {
        if (timer) clearTimeout(timer);
        setTimer(null);
        setMouseHover(false);
    };

    const stopPropagation = (e) => e.stopPropagation();

    const handleClick = (route) => {
        setActive(route.name);
        navigate(route.url);
        // route.url !== "/" && saveRecentApps(route, state);
    };

    const handleLogout = async () => {
        showSuccess('Logout Success!');
        authDispatch({ type: REMOVE_USER });
        history.push('/auth/login');
    };

    const handleSuccess = () => {
        showSuccess('Logout Success!');
        authDispatch({ type: REMOVE_USER });
        navigate('/auth/login');
    };

    const handleError = () => {
        authDispatch({ type: REMOVE_USER });
        navigate('/auth/login');
    };

    const BottomRoutes = [
        {
            name: 'Logout',
            id: 'logout',
            handleClick: handleLogout,
            icon: UilSignout,
        },
    ];

    const renderLogo = () => {
        return (
            <div className={classes.ImageWarpper}>
                {/* <img src={Logo} className={classes.LogoImage} /> */}
                BRAND IMAGE HERE
            </div>
        );
    };

    return (
        <div className={classes.Sidebar}>
            <div
                className={classes.Container}
                onMouseOver={handleMouseOver}
                onMouseLeave={handleMouseOut}
            >
                <div className={classes.Content}>
                    <div onMouseMove={stopPropagation} className={classes.LogoContainer}>
                        {mouseHover ? (
                            <> {renderLogo()}</>
                        ) : (
                            <div className={classes.Title}>BR</div>
                        )}
                    </div>
                    <div
                        className={
                            mouseHover ? classes.RoutesContainerHovered : classes.RoutesContainer
                        }
                    >
                        <div className={classes.AllRoutes}>
                            {processedFilterRoutes.map((route, key) => (
                                <div key={key}>
                                    {route.childRoutes ? (
                                        <ControlledMenuForRoutes
                                            route={route}
                                            active={active}
                                            mouseHover={mouseHover}
                                            key={key}
                                            setActive={setActive}
                                        />
                                    ) : (
                                        <RenderableButton
                                            route={route}
                                            active={active}
                                            mouseHover={mouseHover}
                                            handleClick={handleClick}
                                            key={key}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className={classes.AllRoutes}>
                            {BottomRoutes.map((route, key) => (
                                <RenderableButton
                                    route={route}
                                    active={active}
                                    mouseHover={mouseHover}
                                    handleClick={route.handleClick}
                                    key={key}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;

const RenderableButton = ({ route, active, mouseHover, handleClick, key, reference, ...props }) => {
    const ref = useRef();
    return (
        <div
            key={key}
            onClick={() => handleClick && handleClick(route)}
            ref={mouseHover ? reference : ref}
            {...props}
            className={classes.RouteParent}
        >
            <div
                className={
                    mouseHover
                        ? active?.includes(route.name)
                            ? classes.RouteWrapperActive
                            : classes.RouteWrapperHovered
                        : classes.RouteWrapper
                }
            >
                {mouseHover && <div></div>}
                <div className={classes.RouteImageWrapper}>
                    <IconComponent
                        icon={route.icon}
                        size="var(--font-xl)"
                        style={{ color: 'var(--primary-color-text)' }}
                    />
                </div>
                {mouseHover && <div className={classes.RouteName}>{route.name}</div>}
            </div>
            {route.childRoutes && mouseHover && <UilAngleRight className={classes.ArrowIcon} />}
        </div>
    );
};

const ControlledMenuForRoutes = ({ route, active, mouseHover, key, setActive }) => {
    const ref = useRef(null);
    const [isOpen, setOpen] = useState(false);
    const anchorProps = useClick(isOpen, setOpen);
    const navigate = useNavigate();

    useEffect(() => {
        console.log({mouseHover})
        if (!mouseHover) setOpen(false);
    }, [mouseHover]);

    const handleClick = (subRoute) => {
        setActive(`${route.name} > ${subRoute.name}`);
        navigate(route.url + subRoute.url);
    };

    return (
        <>
            <Menu
                menuButton={
                    <RenderableButton
                        key={key}
                        route={route}
                        active={active}
                        mouseHover={mouseHover}
                    />
                }
                ref={ref}
                hide={!isOpen}
            />
            {/* <RenderableButton
                key={key}
                route={route}
                active={active}
                mouseHover={mouseHover}
                reference={ref}
                {...anchorProps}
            />
            <ControlledMenu
                state={isOpen ? 'open' : 'closed'}
                anchorRef={ref}
                onClose={() => setOpen(false)}
                direction="right"
                arrow="true"
                position="auto"
                offsetX={15}
                menuClassName={classes.MenuWrapper}
                arrowClassName={classes.MenuWrapperArrow}
            >
                {route.childRoutes.map((subRoute) => {
                    return (
                        <MenuItem
                            onClick={() => handleClick(subRoute)}
                            className={classes.MenuItemClassName}
                        >
                            <IconComponent
                                icon={subRoute.icon}
                                size="var(--font-xl)"
                                style={{ color: 'var(--primary-color-text)' }}
                            />
                            <div>{subRoute.name}</div>
                        </MenuItem>
                    );
                })}
            </ControlledMenu> */}
        </>
    );
};
