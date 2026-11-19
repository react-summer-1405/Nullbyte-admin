import { useQuery } from "@tanstack/react-query";
import { getCourseType } from "../../Get";

const useCourseType = () => {
  return useQuery({
    queryKey: ["courseType"],
    queryFn: getCourseType,
  });
};
export default useCourseType;
