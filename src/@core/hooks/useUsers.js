
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/user";

const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    select: (response) => response.data,
  });
};

export default useUsers;
