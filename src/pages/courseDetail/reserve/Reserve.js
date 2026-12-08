import { getCourseUserReserve } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { reserveColumns } from "./RserveColumns";

const Reserve = ({ courseId }) => {
  return (
    <InvoiceList
      id={courseId}
      columns={reserveColumns}
      text={"courseReserve"}
      service={() => getCourseUserReserve(courseId)}
      title={"رزرو"}
    />
  );
};
export default Reserve;
