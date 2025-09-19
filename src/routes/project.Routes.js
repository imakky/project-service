const express = require("express");
const { createProject, getProjectsByWorkspace } = require("../controller/projectController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.use(protect);

router.post("/createproject", createProject);
router.get("/workspace/:workspaceId", getProjectsByWorkspace);

module.exports = router;
