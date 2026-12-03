import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { ACTIVITY_API_END_POINT } from "@/apis/apis";
import { setActivities } from "@/redux/activitySlice";
import { showError } from "@/utils/toast";

const useGetAllActivities = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchActivities = async () => {
      try {
        const firstResponse = await axios.get(
          `${ACTIVITY_API_END_POINT}?page=1&limit=100`,
          { withCredentials: true },
        );

        if (
          !firstResponse.data.success ||
          !Array.isArray(firstResponse.data.data)
        ) {
          throw new Error(
            firstResponse.data.message || "Invalid activity response.",
          );
        }

        const activities = [...firstResponse.data.data];
        const totalPages = firstResponse.data.pagination?.totalPages || 1;

        for (let page = 2; page <= totalPages; page += 1) {
          const response = await axios.get(
            `${ACTIVITY_API_END_POINT}?page=${page}&limit=100`,
            { withCredentials: true },
          );

          if (!response.data.success || !Array.isArray(response.data.data)) {
            throw new Error(
              response.data.message || "Invalid activity response.",
            );
          }

          activities.push(...response.data.data);
        }

        if (isActive) {
          dispatch(setActivities(activities));
        }
      } catch (error) {
        if (isActive) {
          showError(
            error.response?.data?.message ||
              error.message ||
              "Unable to load activity. Please try again.",
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchActivities();

    return () => {
      isActive = false;
    };
  }, [dispatch]);

  return loading;
};

export default useGetAllActivities;
