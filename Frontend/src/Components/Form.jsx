import axios from "axios";
import React, { useContext, useState } from "react";
import { TaskContext } from "../Context/TaskContext";
import { toast } from "react-toastify";

const Form = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [date, setDate] = useState("");
  const { backendUrl, tasks, setTasks, token} = useContext(TaskContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        title,
        description,
        priority,
        date: new Date(date).toISOString().split("T")[0],
      };

      const response = await axios.post(
        backendUrl + "/api/task/add",
        data,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.msg);
        
        // we use this becos i want to update the table ui immediately 
        const newTask = response.data.data || {
          _id: Date.now(), 
          title,
          description,
          priority,
          date: new Date(date).toISOString().split("T")[0],
          status: "Pending"
        };
        
        
        setTasks((prev) => [...prev, newTask]);

        // clear form
        setTitle("");
        setDescription("");
        setPriority("");
        setDate("");
      } else {
        toast.error(response.data.msg);
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto gap-4 text-gray-800"
      >
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className="text-3xl">ADD YOUR TASK</p>
          <hr className="border-none h-[1.6px] w-12 bg-gray-950" />
        </div>
        <div className="flex flex-col">
          <label className="text-xl">Enter Task Title </label>
          <input
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            type="text"
            placeholder="Enter task title..."
            className="w-90 px-3 py-2 border border-gray-800"
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="text-xl">Task Description </label>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            rows="4"
            className="w-90 px-3 py-2 border border-gray-800"
            required
          ></textarea>
        </div>
        <div className="flex flex-col">
          <label className="text-xl">Priority</label>
          <select
            onChange={(e) => setPriority(e.target.value)}
            value={priority}
            className="w-90 px-3 py-2 border border-gray-800"
            required
          >
            <option value="">Select...</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xl">Enter Due Date </label>
          <input
            onChange={(e) => setDate(e.target.value)}
            value={date}
            type="date"
            className="w-90 px-3 py-2 border border-gray-800"
            required
          />
        </div>
        <button className="w-90 rounded-xl cursor-pointer bg-black text-white font-light px-8 py-2 mt-4">
          ADD
        </button>
      </form>
    </div>
  );
};

export default Form;
