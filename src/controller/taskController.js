const Task = require("../models/taskModel");
const Project = require("../models/projectModel");
const { sendToQueue } = require("../utils/rabbitmq");

exports.createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignee,
      priority,
      dueDate,
      dependencies,
    } = req.body;

    if (!title || !project) {
      return res
        .status(400)
        .json({ success: false, message: "Title and project are required" });
    }

    const proj = await Project.findById(project).lean();
    if (!proj) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      project,
      assignee,
      priority: priority || "Medium",
      dueDate,
      dependencies,
      createdBy: req.user?.id,
    });

    sendToQueue("activity_log", {
      action: `Task "${task.title}" created`,
      user: req.user?.id,
      project: task.project,
      task: task._id,
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (err) {
    console.error("Error creating task:", err);
    return res
      .status(500)
      .json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Status is required" });
    }

    const validStatuses = ["Todo", "In Progress", "Done"];
    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({
          success: false,
          message: `Invalid status. Valid statuses are: ${validStatuses.join(
            ", "
          )}`,
        });
    }

    const task = await Task.findById(taskId).populate("dependencies").lean();
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    if (status === "Done") {
      const incompleteDeps = task.dependencies.filter(
        (dep) => dep.status !== "Done"
      );
      if (incompleteDeps.length > 0) {
        return res.status(400).json({
          success: false,
          message:
            "Cannot mark task as Done. Some dependencies are not completed",
          incompleteDependencies: incompleteDeps.map((dep) => ({
            id: dep._id,
            title: dep.title,
            status: dep.status,
          })),
        });
      }
    }

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { status },
      { new: true }
    );

    sendToQueue("activity_log", {
      action: `Task "${updatedTask.title}" moved to ${status}`,
      user: req.user?.id,
      project: updatedTask.project,
      task: updatedTask._id,
    });

    return res.status(200).json({
      success: true,
      message: `Task status updated to ${status}`,
      data: updatedTask,
    });
  } catch (err) {
    console.error("Error updating task status:", err);
    return res
      .status(500)
      .json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
  }
};
