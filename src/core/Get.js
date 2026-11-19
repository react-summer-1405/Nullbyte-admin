import apiClient from "./service/BaseUrl";
export const getCourseLvl = async () => {
  const response = await apiClient.get("/CourseLevel/GetAllCourseLevel");
  return response.data;
};

export const getCourseType = async () => {
  const response = await apiClient.get("/CourseType/GetCourseTypes");
  return response.data;
};

export const getCourseStatus = async () => {
  const reponse = await apiClient.get("/Status");
  return response.data;
};
export const getCourseStep1 = async () => {
  const response = await apiClient.get("/Course/GetCreate");
  return response.data;
};
