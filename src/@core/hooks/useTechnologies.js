import { useQuery } from "@tanstack/react-query";
import { getTechnologies } from "../services/technologyService";

const useTechnologies = () => {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: getTechnologies,
    select: (response) => response.data,
  });
};

export default useTechnologies;