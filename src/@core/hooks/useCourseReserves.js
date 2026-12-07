
import { useQuery } from "@tanstack/react-query";
import { getCourseReserves } from "../services/courseReserve";

const useCourseReserves = () => {
  return useQuery({
    queryKey: ["courseReserves"],
    queryFn: getCourseReserves,
    select: (response) => response.data,
  });
};

export default useCourseReserves;
