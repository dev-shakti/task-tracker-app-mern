import express from "express";
import {
  addTask,
  getAllTasks,
  removeTask,
  updateTask,
} from "../controller/task.controller.js";

const taskRoute = express.Router();

taskRoute.post("/", addTask);
taskRoute.get("/", getAllTasks);
taskRoute.put("/:id", updateTask);
taskRoute.delete("/:id", removeTask);

export default taskRoute;
