const socket = io();

const messagesDiv = document.getElementById("messages");
const usernameInput = document.getElementById("username");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

// Send message
sendBtn.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const message = messageInput.value.trim();

    if (!username || !message) return;

    socket.emit("chatMessage", {
        username,
        message
    });

    messageInput.value = "";
});

// Receive message
socket.on("chatMessage", (data) => {
    const msgDiv = document.createElement("div");
    msgDiv.textContent = data.username + ": " + data.message;
    messagesDiv.appendChild(msgDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
