import { getCoursePayment } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { paymentColumns } from "./PaymentColumn";

const PaymentList = () => {
  return (
    <InvoiceList
      service={() => getCoursePayment("91ff86d2-2830-4c4c-883a-c70ed0ffb329")}
      columns={paymentColumns}
      title={"پرداخت"}
      text={"payment"}
    />
  );
};

export default PaymentList;
