const Task = require("../models/taskModel");
// const Project = require("../models/projectModel");



exports.projectCompletion = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!projectId) {
      return res.status(400).json({ success: false, message: "Project ID is required" });
    }

    const [totalTasks, doneTasks] = await Promise.all([
      Task.countDocuments({ project: projectId }),
      Task.countDocuments({ project: projectId, status: "Done" })
    ]);

    const completion = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

    return res.status(200).json({
      success: true,
      projectId,
      totalTasks,
      doneTasks,
      completion
    });

  } catch (err) {
    console.error("Error calculating project completion:", err);
    return res.status(500).json({ success: false, message: "Internal server error", error: err.message });
  }
};


exports.overdueTasks = async (req, res) => {
  try {
    const now = new Date();

    const tasks = await Task.find({ dueDate: { $lt: now }, status: { $ne: "Done" } })
      .populate("project", "name")  
      .populate("assignee", "name email") 
      .lean();  

    if (!tasks.length) {
      return res.status(404).json({ success: true, message: "No overdue tasks found", data: [] });
    }

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (err) {
    console.error("Error fetching overdue tasks:", err);
    return res.status(500).json({ success: false, message: "Internal server error", error: err.message });
  }
};

