import { getCourseUserReserve } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { reserveColumns } from "./RserveColumns";

const Reserve = () => {
  return (
    <InvoiceList
      columns={reserveColumns}
      text={"courseReserve"}
      service={getCourseUserReserve}
      title={"رزرو"}
    />
  );
};
export default Reserve;
