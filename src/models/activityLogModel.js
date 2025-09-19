const mongoose = require("mongoose");
const { Schema } = mongoose;

const activityLogSchema = new Schema({
  action: String,
  user: { type: Schema.Types.ObjectId, ref: "User" },
  project: { type: Schema.Types.ObjectId, ref: "Project" },
  task: { type: Schema.Types.ObjectId, ref: "Task" }
}, { timestamps: true });

module.exports = mongoose.model("ActivityLog", activityLogSchema);
