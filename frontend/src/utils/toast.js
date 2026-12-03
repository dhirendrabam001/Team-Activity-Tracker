import { toast } from "react-toastify";

const dashboardToastOptions = {
  position: "top-right",
  autoClose: 4200,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  newestOnTop: true,
};

export const showSuccess = (message) =>
  toast.success(message, dashboardToastOptions);

export const showError = (message) =>
  toast.error(message, dashboardToastOptions);

export const showInfo = (message) =>
  toast.info(message, dashboardToastOptions);

export const showWarning = (message) =>
  toast.warning(message, dashboardToastOptions);

export const showPromise = (promise, messages) =>
  toast.promise(
    promise,
    {
      pending: messages?.pending || "Processing...",
      success: {
        render: () => messages?.success || "Completed successfully.",
      },
      error: {
        render: ({ data }) =>
          data?.response?.data?.message ||
          messages?.error ||
          "Something went wrong. Please try again.",
      },
    },
    dashboardToastOptions,
  );
