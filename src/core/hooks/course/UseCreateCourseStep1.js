import { useQuery } from "@tanstack/react-query";
import { getCourseStep1 } from "../../Get";

const useCreateCourse = () => {
  return useQuery({
    queryKey: ["getCourses"],
    queryFn: getCourseStep1,
  });
};
export default useCreateCourse;
