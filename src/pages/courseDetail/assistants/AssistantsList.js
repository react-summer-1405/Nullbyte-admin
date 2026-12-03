import { getAssistants } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddAssistant from "./AddAssistant";
import { assistantColumns } from "./AssitanColumns";

const Assistants = () => {
  return (
    <InvoiceList
      service={() => getAssistants("290031e6-00cc-4a9d-8276-64bb290b5aa1")}
      columns={assistantColumns}
      title={"دستیاران"}
      text={"assistans"}
      customComponent={
        <AddAssistant courseId={"290031e6-00cc-4a9d-8276-64bb290b5aa1"} />
      }
    />
  );
};
export default Assistants;
