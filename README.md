Here’s the **clean README text only** — copy and paste 👇

---

# 💬 WebSocket Chat Application

A real-time chat application built using **Spring Boot (Backend)** and **React + Vite (Frontend)** with WebSocket communication.

---

## 🚀 Features

* 🔄 Real-time messaging using WebSockets
* 👥 Multiple users can chat simultaneously
* ⚡ Fast frontend using Vite + React
* 🎨 Modern dark UI
* 📡 STOMP protocol for message handling
* 🌐 Cross-origin support enabled

---

## 🛠️ Tech Stack

### 🔹 Backend

* Java 21
* Spring Boot
* WebSocket (STOMP)
* Maven

### 🔹 Frontend

* React (Vite)
* JavaScript (JSX)
* CSS (Custom UI)

---

## 📂 Project Structure

```
WEB-SOCKET/

├── backend (Spring Boot)
│   ├── config/
│   │   └── WebSocketConfig.java
│   ├── controller/
│   │   └── ChatController.java
│   ├── model/
│   │   └── Message.java

├── frontend (React)
│   ├── components/
│   │   ├── Chat.jsx
│   │   ├── MessageList.jsx
│   │   └── MessageInput.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
```

---

## ⚙️ How It Works

1. Client connects to WebSocket endpoint:
   `ws://localhost:8080/ws`

2. Messages are sent to:
   `/app/chat`

3. Server broadcasts to:
   `/topic/messages`

---

## ▶️ How to Run

### 🔹 Backend (Spring Boot)

```
cd backend
mvn spring-boot:run
```

Runs on:
`http://localhost:8080`

---

### 🔹 Frontend (React)

```
cd frontend
npm install
npm run dev
```

Runs on:
`http://localhost:5173`

---

## 📸 Screenshots

* UI Design
<img width="1110" height="832" alt="Screenshot 2026-04-23 200315" src="https://github.com/user-attachments/assets/1af9a5c4-8a22-4d50-888a-37f5fb6468ce" />


* Backend Running
<img width="1521" height="783" alt="Screenshot 2026-04-23 200443" src="https://github.com/user-attachments/assets/62f8b481-0b6e-40a4-998f-39337c27747f" />


* Code Structure
<img width="1918" height="1016" alt="Screenshot 2026-04-23 200410" src="https://github.com/user-attachments/assets/c9bbbc96-a98d-4412-ab53-0569e97939ce" />
<img width="569" height="509" alt="Screenshot 2026-04-23 200456" src="https://github.com/user-attachments/assets/add45295-2d87-45a1-8a54-13aa3dc67836" />
<img width="823" height="435" alt="Screenshot 2026-04-23 200508" src="https://github.com/user-attachments/assets/e9875339-04c2-4b13-bb70-775f4c3925a3" />
<img width="777" height="635" alt="Screenshot 2026-04-23 200514" src="https://github.com/user-attachments/assets/2432eb9d-1a3c-4047-85ff-a06f4aff7faa" />




