import axios from "axios";

import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const TaskContext = createContext();

const TaskConstextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const navigate = useNavigate()
  const [token, setToken] = useState('')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    if (!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
    }
  }, [token])

  const fetchData = async () => {
    try {
      if (!token) {
        console.log("No token available, skipping task fetch");
        return;
      }

      const response = await axios.get(`${backendUrl}/api/task/list?page=${page}&limit=5`, {
        headers: { token }
      });

      if (response.data.success) {
        setTasks(response.data.data);
      } else {
        console.error("Failed to fetch tasks:", response.data.msg);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, [token])

  const value = { backendUrl, navigate, token, setToken, tasks, setTasks, fetchData }

  return <TaskContext.Provider value={value}>
    {props.children}
  </TaskContext.Provider>
}

export default TaskConstextProvider;