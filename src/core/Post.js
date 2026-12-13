import { reach } from "yup";
import apiClient from "./service/BaseUrl";

export const postTech = async (value, id) => {
  const result = await apiClient.post(
    `/Course/AddCourseTechnology?courseId=${id}`,
    value,
  );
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
export const login = async (values) => {
  const response = await apiClient.post("/Sign/Login", values);
  const token = response.data?.token;
  localStorage.setItem("token", JSON.stringify(token));

  return response;
};
export const courseCreation = async (values) => {
  const response = await apiClient.post("/Course", values);
  return response;
};

export const addStudentToGroup = async (values) => {
  const response = await apiClient.post(
    "/CourseReserve/SendReserveToCourse",
    values,
  );
  return response;
};

export const createWork = async (value) => {
  const response = await apiClient.post("/AssistanceWork", value);
  return response;
};
export const addDepartment = async (values) => {
  const response = await apiClient.post("/Department", values);
  return response;
};
export const addTerm = async (values) => {
  const response = await apiClient.post("/Term", values);
  return response;
};
export const addCloseDate = async (values) => {
  const response = await apiClient.post("/Term/AddTermCloseDate", values);
  return response;
};
