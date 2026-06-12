import { useEffect, useState } from "react";
import { ref, onChildAdded } from "firebase/database";
import { database } from "../firebase";

function NewsFeed() {
  const [messages, setMessages] = useState([]);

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
          authorEmail: data.authorEmail || "Guest user",
        },
      ]);
    });

    return () => unsubscribe();
  }, []);

  function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
  }

  return (
    <div className="messages">
      {messages.map((item) => (
        <article className="message" key={item.id}>
          <strong>{item.authorEmail}</strong>
          <p>{item.text}</p>
          <span>{formatDate(item.createdAt)}</span>
        </article>
      ))}
    </div>
  );
}

export default NewsFeed;
