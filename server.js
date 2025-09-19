require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const connectDB = require("./src/config/db");
const { connectRabbitMQ } = require("./src/utils/rabbitmq");

const projectRoutes = require("./src/routes/project.Routes");
const taskRoutes = require("./src/routes/task.Routes");
const reportRoutes = require("./src/routes/report.Routes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

connectDB();
connectRabbitMQ();

app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/reports", reportRoutes);

io.on("connection", (socket) => {
  console.log("Client connected", socket.id);
});

const PORT = process.env.PORT || 6000;
server.listen(PORT, () =>
  console.log(`Project Service running on port ${PORT}`)
);

module.exports = io;
