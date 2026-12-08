
import api from "./api";

export const getTeachers = () => {
  return api.get("/Home/GetTeachers");
};
