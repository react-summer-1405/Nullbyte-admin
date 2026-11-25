
import api from "./api";

export const getNews = (
  pageNumber = 1,
  rowsOfPage = 10,
  query = ""
) => {
  return api.get("/News/AdminNewsFilterList", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      SortingCol: "InsertDate",
      SortType: "DESC",
      Query: query,
    },
  });
};

export const createNews = (formData) => {
  return api.post("/News/CreateNews", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getNewsCategories = () => {
  return api.get("/News/GetListNewsCategory");
};

export const updateNews = (formData) => {
  return api.put("/News/UpdateNews", formData);
};

export const createNewsCategory = (formData) => {
  return api.post("/News/CreateNewsCategory", formData);
};


export const updateNewsCategory = (categoryData) => {
  return api.put("/News/UpdateNewsCategory", categoryData);
};

