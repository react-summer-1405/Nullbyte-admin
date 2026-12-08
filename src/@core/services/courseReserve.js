
import api from "./api";

export const getCourseReserves = () => {
  return api.get("/CourseReserve");
};
