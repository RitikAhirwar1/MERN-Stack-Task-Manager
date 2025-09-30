const express = require("express");
const { addTask, taskList, singleTask, dltTask, editTask } = require("../Controllers/task.contoller");
const userAuth = require("../Middleware/userAuth");

const taskRoute= express.Router();


taskRoute.post("/add",userAuth,addTask)
taskRoute.get("/list",userAuth,taskList)
taskRoute.get("/single",userAuth,singleTask)
taskRoute.delete("/remove",userAuth,dltTask)
taskRoute.put("/update",userAuth,editTask)

module.exports=taskRoute;