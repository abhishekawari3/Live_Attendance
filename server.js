require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const WebSocket = require("ws");

const Class = require("./models/Class");
const Attendance = require("./models/Attendance");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

const server = app.listen(3000, () =>
  console.log("Server running on port 3000")
);


const activeSessions = {}; 

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws, req) => {
  console.log("New WebSocket connection");

  ws.on("message", async (message) => {
    try {
      const data = JSON.parse(message);


      const decoded = jwt.verify(data.token, process.env.JWT_SECRET);
      const userId = decoded.id;
      const role = decoded.role;

      if (data.type === "start_session" && role === "teacher") {

        const classId = data.classId;

        activeSessions[classId] = {
          expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
          markedStudents: new Set()
        };

        ws.send(JSON.stringify({
          message: "Attendance session started"
        }));

        console.log("Session started for class:", classId);
      }

      if (data.type === "mark_attendance" && role === "student") {

        const { classId } = data;

        const session = activeSessions[classId];

        if (!session) {
          return ws.send(JSON.stringify({
            error: "No active session"
          }));
        }

        if (Date.now() > session.expiresAt) {
          delete activeSessions[classId];
          return ws.send(JSON.stringify({
            error: "Session expired"
          }));
        }

        if (session.markedStudents.has(userId)) {
          return ws.send(JSON.stringify({
            error: "Already marked"
          }));
        }

        /* VERIFY STUDENT BELONGS TO CLASS */
        const classData = await Class.findById(classId);

        if (!classData.studentIds.includes(userId)) {
          return ws.send(JSON.stringify({
            error: "Not part of this class"
          }));
        }

        const today = new Date().toISOString().split("T")[0];

        await Attendance.create({
          classId,
          studentId: userId,
          status: "present",
          date: today
        });

        session.markedStudents.add(userId);

        ws.send(JSON.stringify({
          message: "Attendance marked successfully"
        }));

        console.log("Attendance marked for:", userId);
      }

    } catch (err) {
      ws.send(JSON.stringify({ error: "Invalid request" }));
    }
  });
});