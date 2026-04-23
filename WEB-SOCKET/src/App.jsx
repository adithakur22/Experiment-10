import "./App.css"; 
import Chat from "./components/Chat";

function App() {
  return (
    <div className="app-container">
      <div className="app">
        <h1>WebSocket Chat</h1>
        <Chat />
      </div>
    </div>
  );
}

export default App;