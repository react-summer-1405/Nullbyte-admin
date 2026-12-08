
import api from "./api";

export const getTechnologies = () => {
  return api.get("/Technology");
};

export const addTechnology = (data) => {
  return api.post("/Technology", data);
};

export const updateTechnology = (data) => {
  return api.put("/Technology", data);
};
