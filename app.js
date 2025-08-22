const express = require('express');
const http = require('http');   
const path = require("path");
const socketio = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`); // ✅ Track connections in console

    socket.on("send-location", (data) => {
        io.emit("receive-location", { id: socket.id, ...data });
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.id}`); // ✅ Track disconnections
        io.emit("user-disconnected", socket.id);
    });
});

app.get("/", (req, res) => {
    res.render('index');
});
const PORT = process.env.PORT || 3000; // ✅ Use env port for deployment
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
