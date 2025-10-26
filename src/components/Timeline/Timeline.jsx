import { useState } from "react";
import { Timeline as PrimeTimeline } from "primereact/timeline";
import { Card } from "primereact/card";
import Typography from "../Typography/Typography";
import IconComponent from "../Icon/Icon";
import { UilEye } from "@iconscout/react-unicons";
import BusinessProcessXmlModal from "../../containers/Meters/Modal/BusinessProcessXmlModal";
import _ from "lodash";

export const Timeline = ({ events = [] }) => {
  const [xmlModal, setXmlModal] = useState({ status: false, data: "" });

  const customizedContent = (item) => {
    return (
      <Card title={""} subTitle={item.status} style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            style={{ display: "flex", gap: "0.3vw", alignItems: "baseline" }}
          >
            <Typography content={"Status : "} />
            <Typography content={item.heading} subtext={true} />
          </div>
          {item.log ? (
            <div
              onClick={() =>
                setXmlModal({
                  status: true,
                  data: item.log
                })
              }
            >
              <IconComponent icon={UilEye} tooltip={"View XML"} />
            </div>
          ) : null}
        </div>
      </Card>
    );
  };

  return (
    <div>
      <BusinessProcessXmlModal
        isOpen={xmlModal.status}
        setOpen={() => {
          setXmlModal({ status: false, data: "" });
        }}
        data={xmlModal.data}
      />
      <div style={{ display: "flex", justifyContent: "start" }}>
        <PrimeTimeline value={events} content={customizedContent} />
      </div>
    </div>
  );
};
