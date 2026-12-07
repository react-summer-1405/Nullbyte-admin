import api from "./api";

export const getUsers = () => {
  return api.get("/User/UserMannage", {
    params: {
      PageNumber: 1,
      RowsOfPage: 1000,
    },
  });
};