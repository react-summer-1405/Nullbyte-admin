import { parse } from "@babel/core";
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
  const response = await apiClient.get(`/Course/${id}`);
  return response.data;
};
export const getCourseComment = async (id) => {
  const response = await apiClient.get(`/Course/GetCourseCommnets/${id}`);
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
export const getCourseUserReserve = async (id) => {
  const response = await apiClient.get(`/CourseReserve/${id}`);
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
    `/CoursePayment/ListOfWhoIsPay?CourseId=91ff86d2-2830-4c4c-883a-c70ed0ffb329`,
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
  return newResponse;
};

export const getAssistantWorks = async (id) => {
  try {
    const assistant = await getAssistants(id);

    if (!assistant) {
      return [];
    }

    const response = await apiClient.get("/AssistanceWork");
    const allWorks = response.data || [];

    const filteredWorks = allWorks.filter((work) => {
      if (work.assistanceId && assistant.id) {
        return work.assistanceId === assistant.id;
      }

      if (work.assistance?.id && assistant.id) {
        return work.assistance.id === assistant.id;
      }

      if (assistant.assistanceName && work.assistance?.user) {
        const fullName = `${work.assistance.user.fName || ""} ${
          work.assistance.user.lName || ""
        }`.trim();
        return fullName === assistant.assistanceName.trim();
      }

      return false;
    });

    return filteredWorks;
  } catch (error) {
    return [];
  }
};

export const getAllAssistants = async () => {
  const response = await apiClient.get("/CourseAssistance");
  return response.data;
};

export const getuser = async () => {
  const response = await apiClient.get("/SharePanel/GetProfileInfo");
  return response.data;
};

export const department = async () => {
  const response = await apiClient.get("/Department");
  return response.data;
};
export const getBuilding = async () => {
  const response = await apiClient.get("/Building");
  return response.data;
};
export const getTrems = async () => {
  const response = await apiClient.get("/Term");
  return response.data;
};
export const getclassRoom = async () => {
  const response = await apiClient.get("/ClassRoom");
  return response.data;
};
