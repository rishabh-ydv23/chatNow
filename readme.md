📌 Simple Real-Time Chat Application (Node.js + Express + Socket.IO)

A very simple real-time chat application built using Node.js, Express, and Socket.IO.
Multiple users can chat in a single common chat room without login or database.

This project is perfect for beginners learning real-time web apps.

🚀 Features

Real-time messaging using Socket.IO

Broadcast messages to all connected users

Shows username + message

No authentication required

No database required

Simple UI – only one HTML page

Clean folder structure (public/ for frontend)

Beginner-friendly code

Works both locally and when deployed on a proper Node hosting service (Render/Railway/etc.)

📁 Project Structure
chatNow/
│── server.js
│── package.json
│── public/
│     ├── index.html
│     ├── style.css
│     └── script.js

⚙️ Installation & Running the App
1. Clone the repository
git clone https://github.com/rishabh-ydv23/chatNow.git
cd chatNow

2. Install dependencies
npm install

3. Start the server
node server.js

4. Open in browser
http://localhost:3000


Open in multiple tabs to test real-time chat.

🛠 Technologies Used

Node.js

Express.js

Socket.IO

HTML / CSS / JavaScript

🗂 Key Files
server.js

Creates an Express server

Serves static files from /public

Handles Socket.IO events

Broadcasts messages to all users

public/index.html

Chat UI with message box and display area

public/style.css

Simple styling

public/script.js

Connects to Socket.IO

Sends/receives chat messages

🌐 Deployment (Recommended)

This project uses Express + WebSockets, so it cannot be deployed as a static site.

Use one of these:

✔ Render Web Service (best)
✔ Railway App
✔ Heroku (if available)

In Render:

Build Command: npm install

Start Command: node server.js

No Publish Directory

Service Type: Web Service

🤝 Contributing

Pull requests are welcome.
If you want improvements or new features like:

Private rooms

User authentication

Typing status

Chat history

Feel free to open an issue!

📄 License

This project is open source and free to use for learning purposes.