import api from "./api";

export const getCourseLevels = () => {
  return api.get("/CourseLevel/GetAllCourseLevel");
};

export const addCourseLevel = (data) => {
  return api.post("/CourseLevel", data);
};