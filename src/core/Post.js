import apiClient from "./service/BaseUrl";

export const postTech = async (value) => {
  const result = await apiClient.post("/Course/AddCourseTechnology", value);
  return result;
};
