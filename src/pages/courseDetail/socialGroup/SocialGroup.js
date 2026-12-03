import { getCourseSocialGroup } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddSocial from "./AddSocial";
import { socialColumns } from "./SocialGroupColumns";

const SocialGroup = () => {
  return (
    <InvoiceList
      service={() =>
        getCourseSocialGroup("533a9506-84dc-4025-816c-806beecfaf62")
      }
      columns={socialColumns}
      title={"گروه های اجتماعی"}
      text={"socialGroup"}
      customComponent={
        <AddSocial courseId={"533a9506-84dc-4025-816c-806beecfaf62"} />
      }
    />
  );
};
export default SocialGroup;
