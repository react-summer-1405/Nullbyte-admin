import { comment } from "postcss/lib/postcss";
import { getCourseComment } from "../../../core/Get";
import InvoiceList from "./list";
import { columns } from "./list/columns";
const Comment = () => {
  return (
    <InvoiceList
      service={getCourseComment}
      title={"دیدگاه"}
      text={"comment"}
      columns={columns}
    />
  );
};

export default Comment;
