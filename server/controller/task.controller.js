import Task from "../model/task.model.js";

export async function addTask(req, res) {
  const { title, description, status, priority, dueDate } = req.body;

  if (!title || !dueDate) {
    return res.status(400).json({
      success: false,
      message: "Title & dueDate is required",
    });
  }

  try {
    const newTask = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
    });

    return res.status(201).json({
      success: true,
      message: "Task added successfully",
      task: newTask,
    });
    
  } catch (error) {
    console.error("Error adding task", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

export async function getAllTasks(req, res) {

  try {
    const tasks = await Task.find({}).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.error("Error getting tasks", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

export async function updateTask(req, res) {
  const { id } = req.params;
  const { title, description, status, priority, dueDate } = req.body;
  try {
    const updateTask = await Task.findByIdAndUpdate(
      id,
      { title, description, status, priority, dueDate },
      { new: true }
    );

    if (!updateTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      task: updateTask,
      message: "Task updated successfully",
    });
  } catch (error) {
    console.error("Error while update task", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

export async function removeTask(req, res) {
  const { id } = req.params;
  
  try {
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      task: deletedTask,
      message: "Task deleted successfully",
    });

  } catch (error) {
    console.error("Error while remove task", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}
