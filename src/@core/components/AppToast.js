import { toast, ToastContainer } from "react-toastify";
import { CheckCircle, XCircle } from "react-feather";
import { useSkin } from "@hooks/useSkin";

import "react-toastify/dist/ReactToastify.css";

let currentSkin = "light";

const getToastOptions = (type) => ({
  position: "top-right",
  autoClose: 2000,
  closeButton: false,
  hideProgressBar: true,
  pauseOnHover: false,
  pauseOnFocusLoss: false,
  draggable: false,

  style: {
    backgroundColor:
      currentSkin === "dark" ? "#283046" : "#ffffff",
    color:
      currentSkin === "dark" ? "#d0d2d6" : "#6e6b7b",
    fontFamily: "Yekan",
    direction: "rtl",
    textAlign: "center",
    borderRadius: "8px",
    boxShadow:
      currentSkin === "dark"
        ? "0 4px 15px rgba(0, 0, 0, 0.25)"
        : "0 4px 15px rgba(0, 0, 0, 0.1)",
  },

  icon:
    type === "success" ? (
      <CheckCircle size={22} color="#28c76f" />
    ) : (
      <XCircle size={22} color="#ea5455" />
    ),
});

export const AppToast = {
  success: (message) => {
    toast.success(message, getToastOptions("success"));
  },

  error: (message) => {
    toast.error(message, getToastOptions("error"));
  },
};

export const AppToastContainer = () => {
  const { skin } = useSkin();

  currentSkin = skin;

  return (
    <ToastContainer
      position="top-right"
      autoClose={2000}
      rtl={true}
      theme={skin === "dark" ? "dark" : "light"}
      closeButton={false}
      hideProgressBar={true}
      draggable={false}
      pauseOnHover={false}
      pauseOnFocusLoss={false}
      style={{
        left: "0",
        right: "auto",
      }}
    />
  );
};