import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Paginator } from "primereact/paginator";
import NoData from "../../assets/noData.png";

const Table = ({
  data = [],
  head = [],
  keys = [],
  addIndex = false,
  Pagination = false,
  limit = 30,
  handlePageChange,
  page = 1,
  totalCount = 0,
}) => {
  return (
    <div>
      <div>
        <DataTable
          value={data}
          showGridlines
          rowHover
          resizableColumns
          emptyMessage={
            <div>
              <div>
                <img src={NoData} alt="No Data" />
              </div>
              <div>No Records To Display</div>
            </div>
          }
          pt={{
            table: 'table-container'
          }}
        >
          {head.map((col, i) => (
            <Column
              key={col.field}
              field={col.field}
              header={col.header}
              align={"center"}
            />
          ))}
        </DataTable>
      </div>
      <div>
        {Pagination && (
          <Paginator
            first={page * limit}
            rows={limit}
            totalRecords={totalCount}
            onPageChange={(e) => handlePageChange(e.page)}
            template="PrevPageLink PageLinks NextPageLink"
          />
        )}
      </div>
    </div>
  );
};

export default Table;
