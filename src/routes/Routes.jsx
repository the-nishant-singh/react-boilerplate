import Users from '../containers/Admin/Users';
import Home from '../containers/Home/Home';
import { UilCreateDashboard, UilUserSquare } from '@iconscout/react-unicons';

const TempComp = () => {
    return <div>temp 1</div>;
};

const TempCom2 = () => {
    return <div>temp 2</div>;
};

export const PROTECTED_ROUTES = [
    {
        name: 'Dashboard',
        id: 'dashboard',
        url: '/',
        component: Home,
        icon: UilCreateDashboard,
    },
    {
        name: 'Users',
        id: 'users',
        url: '/users',
        component: Users,
        icon: UilUserSquare,
    },
    {
        name: 'Comp',
        id: 'comp',
        url: '/comp',
        icon: UilUserSquare,
        childRoutes: [
            {
                name: 'temp 1',
                id: 'temp1',
                url: '/temp1',
                component: TempComp,
                icon: UilCreateDashboard,
            },
            {
                name: 'temp 2',
                id: 'temp2',
                url: '/temp2',
                component: TempCom2,
                icon: UilUserSquare,
            },
        ],
    },
];
