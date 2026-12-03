import { useQuery } from "@tanstack/react-query";
import { getCourse } from "../../Get";

const UseGEtCourse = () => {
  return useQuery({
    queryKey: ["Courses"],
    queryFn: getCourse,
  });
};

export default UseGEtCourse;
