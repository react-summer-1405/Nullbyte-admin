import api from "./api";

export const getCourses = (
  pageNumber = 1,
  rowsOfPage = 10,
  query = ""
) => {
  return api.get("/Course/CourseList", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      Query: query,
    },
  });
};