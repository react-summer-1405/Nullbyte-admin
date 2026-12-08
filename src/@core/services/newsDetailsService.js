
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

export const getNewsComments = async (newsId) => {
  const response = await api.get("/News/GetAdminNewsComments", {
    params: {
      NewsId: newsId,
    },
  });

  return response.data;
};

export const getNewsReplies = async (commentId) => {
  const response = await api.get("/News/GetRepliesComments", {
    params: {
      Id: commentId,
    },
  });

  return response.data;
};

export const createNewsReplyComment = async (replyData) => {
  const response = await api.post(
    "/News/CreateNewsReplyComment",
    replyData
  );

  return response.data;
};

export default getNewsDetails;
