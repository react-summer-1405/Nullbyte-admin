import { useQuery } from "@tanstack/react-query";
import { getCourseLvl } from "../../Get";

const useCourseLvl = () => {
  return useQuery({
    queryKey: ["courseLvl"],
    queryFn: getCourseLvl,
  });
};
export default useCourseLvl;
