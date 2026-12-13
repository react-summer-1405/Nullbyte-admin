import Breadcrumbs from "@components/breadcrumbs";
import InvoiceList from "../courseDetail/comment/list";
import { getclassRoom } from "../../core/Get";
import { classRoomColumn } from "./ClassRoomColumn";

const ClassRoom = () => {
  return (
    <div>
      <Breadcrumbs
        title="مدیریت کلاس ها"
        data={[{ title: "مدیریت دوره‌ها" }, { title: " مدیریت کلاس ها" }]}
      />
      <div>
        <InvoiceList
          title={"کلاس ها"}
          text={"classRoom"}
          service={getclassRoom}
          columns={classRoomColumn}
        />
      </div>
    </div>
  );
};

export default ClassRoom;
