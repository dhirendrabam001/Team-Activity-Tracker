import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { TASK_API_END_POINT } from "@/apis/apis";
import { setTasks } from "@/redux/taskSlice";
import { showError } from "@/utils/toast";

const useGetAllTasks = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchTasks = async () => {
      try {
        const firstResponse = await axios.get(
          `${TASK_API_END_POINT}?page=1&limit=100`,
          { withCredentials: true },
        );

        if (
          !firstResponse.data.success ||
          !Array.isArray(firstResponse.data.data)
        ) {
          throw new Error(
            firstResponse.data.message || "Invalid tasks response.",
          );
        }

        const tasks = [...firstResponse.data.data];
        const totalPages = firstResponse.data.pagination?.totalPages || 1;

        for (let page = 2; page <= totalPages; page += 1) {
          const response = await axios.get(
            `${TASK_API_END_POINT}?page=${page}&limit=100`,
            { withCredentials: true },
          );

          if (!response.data.success || !Array.isArray(response.data.data)) {
            throw new Error(response.data.message || "Invalid tasks response.");
          }

          tasks.push(...response.data.data);
        }

        if (isActive) {
          dispatch(setTasks(tasks));
        }
      } catch (error) {
        if (isActive) {
          showError(
            error.response?.data?.message ||
              error.message ||
              "Unable to load tasks. Please try again.",
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchTasks();

    return () => {
      isActive = false;
    };
  }, [dispatch]);

  return loading;
};

export default useGetAllTasks;
