import { getAssistants } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { dutiesColumns } from "./DutiesColumns";

const AssistantDutiesList = ({ courseId }) => {
  return (
    <InvoiceList
      service={() => getAssistantworks(courseId)}
      columns={dutiesColumns}
      title={"وظایف دستیاران"}
      text={"duties"}
    />
  );
};

export default AssistantDutiesList;
