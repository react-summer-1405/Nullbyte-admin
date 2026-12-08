import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../services/courseService";

const PAGE_SIZE = 10;

const getAllCourses = async () => {
  const firstResponse = await getCourses(1, PAGE_SIZE);
  const firstData = firstResponse.data;

  const allCourses = [...(firstData?.courseDtos ?? [])];
  const totalCount = firstData?.totalCount ?? allCourses.length;

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  if (totalPages > 1) {
    const requests = Array.from(
      { length: totalPages - 1 },
      (_, index) => getCourses(index + 2, PAGE_SIZE)
    );

    const responses = await Promise.all(requests);

    responses.forEach((response) => {
      allCourses.push(...(response.data?.courseDtos ?? []));
    });
  }

  return {
    ...firstData,
    courseDtos: allCourses,
    totalCount,
  };
};

const useCourses = (fetchAll = false) => {
  return useQuery({
    queryKey: fetchAll ? ["courses", "all"] : ["courses"],
    queryFn: fetchAll
      ? getAllCourses
      : () => getCourses(1, PAGE_SIZE),
    select: (response) => response.data ?? response,
  });
};

export default useCourses;