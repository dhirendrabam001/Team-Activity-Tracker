import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setProjects } from "@/redux/projectSlice";
import { PROJECT_API_END_POINT } from "@/apis/apis";
import { showError } from "@/utils/toast";

const useGetAllProjects = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGetProjects = async () => {
      try {
        const res = await axios.get(`${PROJECT_API_END_POINT}/allProjects`, {
          withCredentials: true,
        });

        if (!res.data.success || !Array.isArray(res.data.data)) {
          throw new Error(res.data.message || "Invalid projects response.");
        }

        dispatch(setProjects(res.data.data));
      } catch (error) {
        showError(
          error.response?.data?.message ||
            error.message ||
            "Unable to load projects. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGetProjects();
  }, [dispatch]);

  return loading;
};

export default useGetAllProjects;
