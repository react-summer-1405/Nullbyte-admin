
import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../services/teacher";

const useTeachers = () => {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    select: (response) => response.data,
  });
};

export default useTeachers;
