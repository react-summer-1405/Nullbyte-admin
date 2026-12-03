import apiClient from "./service/BaseUrl";

export const activeCourse = async (value) => {
  const response = await apiClient.put(
    "/Course/ActiveAndDeactiveCourse",
    value,
  );
  return response;
};

export const updateCourseStatus = async (value) => {
  const response = await apiClient.put("/Course/UpdateCourseStatus", value);
  return response;
};

export const updateCourseGroupe = async (value) => {
  const response = await apiClient.put("/CourseGroup", value);
  return response;
};
