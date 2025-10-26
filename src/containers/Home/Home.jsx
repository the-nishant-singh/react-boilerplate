import TabsComponent from "../../components/Tabs/Tabs.jsx";
import Sample from "./Sample.jsx";

const Home = ({ cId }) => {
  const tabs = [
    {
      name: "Sample",
      component: <Sample/>
    }
  ];

  return (
    <div>
      <TabsComponent
        tabs={tabs}
        // tabIdx={tabIdx}
        // setTabIdx={setTabIdx}
        cId={cId}
      />
    </div>
  );
};

export default Home;
