import React, { useEffect, useRef } from 'react';
import { Menu as PrimeMenu } from 'primereact/menu';

const Menu = ({ menuButton, hide, items = [], className = '', popup = true, ...props }) => {
    const menuRef = useRef(null);

    

    const clonedButton = React.cloneElement(menuButton, {
        onClick: (e) => menuRef.current?.toggle?.(e),
    });

    return (
        <>
            {clonedButton}
            <PrimeMenu model={items} popup={popup} ref={menuRef} className={className} {...props} />
        </>
    );
};

export default Menu;
