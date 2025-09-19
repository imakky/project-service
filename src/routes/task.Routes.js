const express = require("express");
const { createTask, updateTaskStatus } = require("../controller/taskController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.use(protect);

router.post("/taskcreate", createTask);
router.put("/:taskId/status", updateTaskStatus);

module.exports = router;
