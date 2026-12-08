import apiClient from "./service/BaseUrl";

export const deleteGroupe = async (value) => {
  const response = await apiClient.delete("/CourseGroup", value);
};
