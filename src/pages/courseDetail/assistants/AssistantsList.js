import { getAssistants } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddAssistant from "./AddAssistant";
import { assistantColumns } from "./AssitanColumns";

const Assistants = ({ courseId }) => {
  return (
    <InvoiceList
      service={() => getAssistants(courseId)}
      columns={assistantColumns}
      title={"دستیاران"}
      text={"assistans"}
      customComponent={<AddAssistant courseId={courseId} />}
    />
  );
};
export default Assistants;
