import TabsComponent from "../../../components/Tabs/Tabs";
import { AllUsers } from "./AllUsers";


const Users = ({ cId }) => {
    const tabs = [
        {
            name: "All Users",
            component: <AllUsers />
        }
    ];

    return (
        <div>
            <TabsComponent
                tabs={tabs}
                cId={cId}
            />
        </div>
    );
};

export default Users;
