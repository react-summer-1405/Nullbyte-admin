
import api from "./api";

const getNewsDetails = async (newsId) => {
  const response = await api.get(`/News/${newsId}`);

  return response.data;
};

export const activeDeactiveNews = (id, active) => {
  const formData = new FormData();

  formData.append("Active", active);
  formData.append("Id", id);

  return api.put("/News/ActiveDeactiveNews", formData);
};

export default getNewsDetails;
