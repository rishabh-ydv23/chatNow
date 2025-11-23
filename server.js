const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve files inside public/
app.use(express.static("public"));

// When a user connects
io.on("connection", (socket) => {
    console.log("A user connected");

    // Receive a message from a user
    socket.on("chatMessage", (data) => {
        // Broadcast to all users including sender
        io.emit("chatMessage", data);
    });

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });
});

// Start server
http.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
