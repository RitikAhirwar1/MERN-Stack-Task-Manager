import React, { useContext, useEffect, useState } from "react";
import { TaskContext } from "../Context/TaskContext";
import axios from "axios";
import { toast } from "react-toastify";

const Table = () => {
  const { tasks, setTasks, backendUrl, token } = useContext(TaskContext);
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: "",
    description: "",
    priority: "",
    date: ""
  });


  const handleEditClick = (task) => {
    setEditingId(task._id);

    // changging formate of date
    const formattedDate = new Date(task.date).toISOString().split('T')[0];

    setEditFormData({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      date: formattedDate
    });
  };


  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle save edit

  const handleSaveEdit = async (id) => {
    try {

      const updatedTask = {
        id: id,
        title: editFormData.title,
        description: editFormData.description,
        priority: editFormData.priority,
        date: new Date(editFormData.date).toISOString().split('T')[0]
      };


      setTasks(prev =>
        prev.map(task =>
          task._id === id ? {
            ...task,
            title: updatedTask.title,
            description: updatedTask.description,
            priority: updatedTask.priority,
            date: updatedTask.date
          } : task
        )
      );

      // now we  update to backend

      const response = await axios.put(
        backendUrl + "/api/task/update",
        updatedTask,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Task updated successfully");
        setEditingId(null); //when i update so we get Exit edit mode
      } else {
        toast.error(response.data.msg || "Failed to update task");

      }
    } catch (error) {
      console.error("Error updating task:", error);
      toast.error("Failed to update task");
    }
  };


  const fetchData = async (page = 1) => {
    try {
      setIsLoading(true);
      if (!token) {
        console.error("No authentication token found");
        toast.error("Please login to view your tasks");
        setIsLoading(false);
        return;
      }

      const response = await axios.get(`${backendUrl}/api/task/list?page=${page}&limit=5`, {
        headers: { token }
      });

      if (response.data.success) {
        setTasks(response.data.data);
        setCurrentPage(response.data.pagination.currentPage);
        setTotalPages(response.data.pagination.totalPages);
      } else {
        toast.error(response.data.msg || "Failed to fetch tasks");
      }
    } catch (error) {
      console.error("Error fetching tasks:", error.message);
      toast.error(error.response?.data?.msg || "Failed to fetch tasks");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const dltBtn = async (id) => {
    console.log(id)
    try {
      const response = await axios.delete(backendUrl + "/api/task/remove", {
        headers: { token },
        data: { _id: id }
      });
      console.log(response)
      if (response.data.success) {
        toast.success(response.data.msg);
        setTasks((prev) => prev.filter((task) => task._id !== id));
      }
      else {
        console.log(response.data)
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Failed to delete task");
    }
  };
  const toggleBtn = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "Completed" ? "Pending" : "Completed";

      // Update UI immediately for better user experience
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id
            ? { ...task, status: newStatus }
            : task
        )
      );

      // Send update to backend
      const response = await axios.put(
        backendUrl + "/api/task/update",
        { id, status: newStatus },
        { headers: { token } }
      );

      if (!response.data.success) {
        // Revert UI change if backend update fails
        setTasks((prev) =>
          prev.map((task) =>
            task._id === id
              ? { ...task, status: currentStatus }
              : task
          )
        );
        toast.error("Failed to update task status");
      }
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Failed to update task status");
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-4">Task List</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-600">No tasks available.</p>
      ) : (
        <>
          <table className="w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Title</th>
                <th className="p-2 border">Priority</th>
                <th className="p-2 border">Due Date</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* {task.status || "pending"} */}
              {tasks.map((task) => (
                <tr key={task._id}>
                  {editingId === task._id ? (
                    // Edit mode
                    <>
                      <td className="p-2 border">
                        <input
                          type="text"
                          name="title"
                          value={editFormData.title}
                          onChange={handleEditChange}
                          className="w-full px-2 py-1 border"
                        />
                      </td>
                      <td className="p-2 border">
                        <select
                          name="priority"
                          value={editFormData.priority}
                          onChange={handleEditChange}
                          className="w-full px-2 py-1 border"
                        >
                          <option value="high">High</option>
                          <option value="medium">Medium</option>
                          <option value="low">Low</option>
                        </select>
                      </td>
                      <td className="p-2 border">
                        <input
                          type="date"
                          name="date"
                          value={editFormData.date}
                          onChange={handleEditChange}
                          className="w-full px-2 py-1 border"
                        />
                      </td>
                      <td className="p-2 border">
                        <button
                          onClick={() => { toggleBtn(task._id, task.status) }}
                          className={task.status === "Completed" ? "bg-green-500 text-white px-2 py-1 rounded" : "bg-yellow-500 text-white px-2 py-1 rounded"}
                        >
                          {task.status}
                        </button>
                      </td>
                      <td className="p-2 border flex space-x-2">
                        <button
                          className="bg-green-600 text-white px-2 py-1 rounded"
                          onClick={() => handleSaveEdit(task._id)}
                        >
                          Save
                        </button>
                        <button
                          className="bg-gray-500 text-white px-2 py-1 rounded"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    // this is edit mode condition
                    <>
                      <td className="p-2 border">{task.title}</td>
                      <td className="p-2 border">{task.priority}</td>
                      <td className="p-2 border">
                        {new Date(task.date).toLocaleDateString()}
                      </td>
                      <td className="p-2 border">
                        <button
                          onClick={() => { toggleBtn(task._id, task.status) }}
                          className={task.status === "Completed" ? "bg-green-500 text-white px-2 py-1 rounded" : "bg-yellow-500 text-white px-2 py-1 rounded"}
                        >
                          {task.status}
                        </button>
                      </td>
                      <td className="p-2 border flex space-x-2">
                        <button
                          className="bg-blue-600 text-white px-2 py-1 rounded"
                          onClick={() => handleEditClick(task)}
                        >
                          Edit
                        </button>
                        <button
                          className="bg-red-600 text-white px-2 py-1 rounded"
                          onClick={() => { dltBtn(task._id) }}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

        // {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-4 space-x-2">
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className={currentPage === 1 ? "px-3 py-1 rounded bg-gray-300" : "px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"}
              >
                First
              </button>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={currentPage === 1 ? "px-3 py-1 rounded bg-gray-300" : "px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"}
              >
                Prev
              </button>

              <span className="px-3 py-1">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={currentPage === totalPages ? "px-3 py-1 rounded bg-gray-300" : "px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"}
              >
                Next
              </button>
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className={currentPage === totalPages ? "px-3 py-1 rounded bg-gray-300" : "px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"}
              >
                Last
              </button>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-center mt-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          )}
        </>
      )};
    </div>
  );
};

export default Table;
