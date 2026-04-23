function MessageList({ messages }) {
  return (
    <div>
      {messages.map((msg, i) => (
        <div key={i} className="message">
          <b>{msg.sender}:</b> {msg.content}
        </div>
      ))}
    </div>
  );
}

export default MessageList;