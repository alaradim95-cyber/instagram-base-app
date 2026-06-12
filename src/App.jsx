import { useEffect, useState } from "react";
import { ref, push, set, onChildAdded } from "firebase/database";
import { database } from "./firebase";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const messagesRef = ref(database, "messages");

    const unsubscribe = onChildAdded(messagesRef, (snapshot) => {
      const data = snapshot.val();

      setMessages((oldMessages) => [
        ...oldMessages,
        {
          id: snapshot.key,
          text: data.text,
          createdAt: data.createdAt,
        },
      ]);
    });

    return () => unsubscribe();
  }, []);

  function writeData(text) {
    const messagesRef = ref(database, "messages");
    const newMessageRef = push(messagesRef);

    return set(newMessageRef, {
      text: text,
      createdAt: new Date().toISOString(),
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (message.trim() === "") {
      return;
    }

    writeData(message.trim());
    setMessage("");
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
  }

  return (
    <main className="app">
      <section className="chat-card">
        <header className="chat-header">
          <h1>Tamkeengram Chat</h1>
          <p>Firebase realtime chat</p>
        </header>

        <div className="messages">
          {messages.map((item) => (
            <article className="message" key={item.id}>
              <p>{item.text}</p>
              <span>{formatDate(item.createdAt)}</span>
            </article>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write a message..."
          />
          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  );
}

export default App;
