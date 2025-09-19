const express = require("express");
const { projectCompletion, overdueTasks } = require("../controller/reportController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.use(protect);

router.get("/completion/:projectId", projectCompletion);
router.get("/overdue", overdueTasks);

module.exports = router;
