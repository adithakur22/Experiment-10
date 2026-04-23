import { useState } from "react";
import MessageList from "./MessageList";

function Chat() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!name || !message) return;

    const newMsg = {
      sender: name,
      content: message,
    };

    setMessages([...messages, newMsg]);
    setMessage("");
  };

  return (
    <>
      <div className="input-group">
        <input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="chat-box">
        <MessageList messages={messages} />
      </div>

      <div className="input-group">
        <input
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </>
  );
}

export default Chat;