// Standard library imports
import React, { useEffect, useState } from 'react';

// External library imports
import { TabView, TabPanel } from 'primereact/tabview';

const TabsComponent = ({ tabs, style = {}, tabIdx = 0, setTabIdx, cId }) => {
    const [activeIndex, setActiveIndex] = useState(tabIdx);

    useEffect(() => {
        setActiveIndex(tabIdx);
    }, [tabIdx]);

    const handleTabChange = (e) => {
        setActiveIndex(e.index);
        setTabIdx && setTabIdx(e.index);
    };

    return (
        <>
            <TabView
                activeIndex={activeIndex}
                onTabChange={handleTabChange}
                pt={{ navContainer: 'tab-container', panelContainer: 'tab-panel' }}
            >
                {tabs.map((tab, index) => (
                    <TabPanel key={tab.name} header={tab.name} style={style}>
                        {React.cloneElement(tab.component, {
                            cId: cId ? `${cId}_${index}` : `${index}`,
                        })}
                    </TabPanel>
                ))}
            </TabView>
        </>
    );
};

export default TabsComponent;
