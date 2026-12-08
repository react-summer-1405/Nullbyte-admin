import { getCourseSocialGroup } from "../../../core/Get";
import InvoiceList from "../comment/list";
import AddSocial from "./AddSocial";
import { socialColumns } from "./SocialGroupColumns";

const SocialGroup = ({ id }) => {
  return (
    <InvoiceList
      service={() => getCourseSocialGroup(id)}
      columns={socialColumns}
      title={"گروه های اجتماعی"}
      text={"socialGroup"}
      customComponent={<AddSocial courseId={id} />}
    />
  );
};
export default SocialGroup;
