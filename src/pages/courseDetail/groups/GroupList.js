import { getCourseGroupe } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddGroupe from "./Addgroup";
import { GroupeColumns } from "./GroupeColumns";

const GroupeList = ({ id }) => {
  return (
    <InvoiceList
      service={() => getCourseGroupe("1", id)}
      title={"گروه ها"}
      text={"groups"}
      columns={GroupeColumns}
      customComponent={<AddGroupe courseId={id} />}
    />
  );
};
export default GroupeList;
