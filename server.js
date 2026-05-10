const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const pollRoutes = require("./routes/pollRoutes");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// socket setup
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// attach io to requests
app.use((req, res, next) => {
  req.io = io;
  next();
});

// routes
app.use("/api/polls", pollRoutes);

// socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

// start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});