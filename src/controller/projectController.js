const Project = require("../models/projectModel");
const { sendToQueue } = require("../utils/rabbitmq");

exports.createProject = async (req, res) => {
  try {
    const { name, description, workspace } = req.body;


    if (!name || !description || !workspace) {
      return res.status(400).json({ message: "Name, Description and Workspace are required" });
    }

    const project = await Project.create({
      name: name.trim(),
      description: description?.trim() || "",
      workspace,
      createdBy: req.user?.id
    });

    sendToQueue("activity_log", {
      action: `Project "${project.name}" created`,
      user: req.user?.id,
      project: project._id
    });

    return res.status(201).json({ 
      success: true,
      message: "Project created successfully",
      data: project 
    });

  } catch (err) {
    console.error("Error creating project:", err);
    return res.status(500).json({ 
      success: false,
      message: "Internal server error",
      error: err.message 
    });
  }
};


exports.getProjectsByWorkspace = async (req, res) => {
  const { workspaceId } = req.params;
  try {
    const projects = await Project.find({ workspace: workspaceId });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
