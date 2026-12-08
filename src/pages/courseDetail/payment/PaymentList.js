import { getCoursePayment } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { paymentColumns } from "./PaymentColumn";

const PaymentList = ({ id }) => {
  return (
    <InvoiceList
      service={() => getCoursePayment(id)}
      columns={paymentColumns}
      title={"پرداخت"}
      text={"payment"}
    />
  );
};

export default PaymentList;
