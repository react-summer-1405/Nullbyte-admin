import { useQuery } from "@tanstack/react-query";
import { getCourse } from "../../Get";

const UseGEtCourse = (courseId) => {
  return useQuery({
    queryKey: ["Courses"],
    queryFn: () => getCourse(courseId),
  });
};

export default UseGEtCourse;
