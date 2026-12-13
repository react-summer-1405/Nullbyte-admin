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
export const changeAssistance = async (values) => {
  const response = await apiClient.put("/CourseAssistance", values);
  return response;
};
export const updateWork = async (values) => {
  const response = await apiClient.put("/AssistanceWork", values);
  return response;
};
export const updateTerm = async (values) => {
  const response = await apiClient.put("/Term", values);
  return response;
};

export const updateCloseDAte = async (values) => {
  const response = await apiClient.put("/Term/UpdateTermCloseDate", values);
  return response;
};
export const updateClassRoom = async (values) => {
  const response = await apiClient.put("/ClassRoom", values);
  return response;
};
