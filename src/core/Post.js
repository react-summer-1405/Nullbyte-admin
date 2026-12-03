import apiClient from "./service/BaseUrl";

export const postTech = async (value) => {
  const result = await apiClient.post("/Course/AddCourseTechnology", value);
  return result;
};

export const acceptComment = async (id) => {
  const response = await apiClient.post(`/Course/AcceptCourseComment/${id}`);
  return response;
};

export const replyCommnet = async (params) => {
  const response = await apiClient.post(
    "/Course/AddReplyCourseComment",
    params,
  );
  return response;
};
export const addUserToGroupe = async (value) => {
  const response = await apiClient.post("  ", value);
};
export const addGroup = async (value) => {
  const response = await apiClient.post("/CourseGroup", value);
  return response;
};
export const addSocial = async (values) => {
  const response = await apiClient.post("/CourseSocialGroup", values);
  return response;
};
export const addAssistant = async (values) => {
  const response = await apiClient.post("/CourseAssistance", values);
  return response;
};
