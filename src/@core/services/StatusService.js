
import api from "./api";
export const getStatuses = () => {
  return api.get("/Status");
};

export const addStatus = (data) => {
  return api.post("/Status", data);
};

export const updateStatus = (data) => {
  return api.put("/Status", data);
};
