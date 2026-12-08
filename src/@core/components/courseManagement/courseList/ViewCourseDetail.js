import { Eye } from "react-feather";
import { useNavigate } from "react-router-dom";

const ViewCourseDetail = ({ id }) => {
  const navigate = useNavigate();
  return (
    <div>
      {" "}
      <Eye
        onClick={() => {
          navigate(`/courses/detail/preview/${id}`);
        }}
        size={15}
      />
    </div>
  );
};

export default ViewCourseDetail;
