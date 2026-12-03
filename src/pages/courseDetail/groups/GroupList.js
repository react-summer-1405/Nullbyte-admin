import { getCourseGroupe } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddGroupe from "./Addgroup";
import { GroupeColumns } from "./GroupeColumns";

const GroupeList = () => {
  return (
    <InvoiceList
      service={() =>
        getCourseGroupe("1", "91ff86d2-2830-4c4c-883a-c70ed0ffb329")
      }
      title={"گروه ها"}
      text={"groups"}
      columns={GroupeColumns}
      customComponent={
        <AddGroupe courseId={"91ff86d2-2830-4c4c-883a-c70ed0ffb329"} />
      }
    />
  );
};
export default GroupeList;
