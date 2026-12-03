import { getAssistants } from "../../../core/Get";
import InvoiceList from "../comment/list";
import { dutiesColumns } from "./DutiesColumns";

const AssistantDutiesList = () => {
  return (
    <InvoiceList
      service={() => getAssistants("290031e6-00cc-4a9d-8276-64bb290b5aa1")}
      columns={dutiesColumns}
      title={"وظایف دستیاران"}
      text={"duties"}
    />
  );
};

export default AssistantDutiesList;
