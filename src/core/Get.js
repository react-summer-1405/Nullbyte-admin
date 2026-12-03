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
export const getCourse = async (id) => {
  const response = await apiClient.get(
    `/Course/91ff86d2-2830-4c4c-883a-c70ed0ffb329`,
  );
  return response.data;
};
export const getCourseComment = async () => {
  const response = await apiClient.get(
    `/Course/GetCourseCommnets/91ff86d2-2830-4c4c-883a-c70ed0ffb329`,
  );
  return response.data;
};
export const getAllTech = async () => {
  const response = await apiClient.get("/Home/GetTechnologies");
  return response.data;
};
export const getStatus = async () => {
  const response = await apiClient.get("/Status");
  return response.data;
};
export const getCourseUserReserve = async () => {
  const response = await apiClient.get(
    "/CourseReserve/91ff86d2-2830-4c4c-883a-c70ed0ffb329",
  );
  return response.data;
};
export const getCourseGroupe = async (teacherId, courseId) => {
  const response = await apiClient.get(
    `/CourseGroup/GetCourseGroup?TeacherId=${teacherId}&CourseId=${courseId}`,
  );
  return response.data;
};
export const getCoursePayment = async (courseId) => {
  const response = await apiClient.get(
    `/CoursePayment/ListOfWhoIsPay?CourseId=${courseId}`,
  );
  return response.data;
};
export const getGroupe = async () => {
  const response = await apiClient.get(
    "/CourseGroup?PageNumber=1&RowsOfPage=10&SortingCol=DESC&SortType=Expire&Query=",
  );
  return response.data;
};
export const getCourseSocialGroup = async (id) => {
  const response = await apiClient.get(`/CourseSocialGroup`);
  const newResponse = response.data.filter((value) => value.courseId === id);
  return newResponse;
};
export const updateSocial = async (values) => {
  const response = await apiClient.put("/CourseSocialGroup", values);
  return response;
};
export const getAssistants = async (id) => {
  const response = await apiClient.get("/CourseAssistance");
  const newResponse = response.data.filter((value) => value.courseId === id);
  console.log("Assistants:", newResponse);
  return newResponse;
};
export const getAllAssistants = async () => {
  const response = await apiClient.get("/CourseAssistance");
  return response.data;
};
