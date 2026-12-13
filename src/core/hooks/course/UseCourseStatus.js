import { useQuery } from "@tanstack/react-query";
import { getCourseStatus } from "../../Get";

const useCourseStatus = () => {
  return useQuery({
    queryKey: ["courseStatus"],
    queryFn: getCourseStatus,
  });
};
export default useCourseStatus;
