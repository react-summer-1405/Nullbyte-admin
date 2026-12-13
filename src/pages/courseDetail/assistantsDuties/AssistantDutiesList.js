import { getAssistants, getAssistantWorks } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddWork from "./AddWork";
import { dutiesColumns } from "./DutiesColumns";

const AssistantDutiesList = ({ courseId }) => {
  return (
    <InvoiceList
      service={() => getAssistantWorks(courseId)}
      columns={dutiesColumns}
      title={"وظایف دستیاران"}
      text={"duties"}
      customComponent={<AddWork courseId={courseId} />}
    />
  );
};

export default AssistantDutiesList;
