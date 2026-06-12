import { useState } from "react";
import { ref, push, set } from "firebase/database";
import { database } from "../firebase";

function Composer({ user }) {
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (message.trim() === "") {
      return;
    }

    const messagesRef = ref(database, "messages");
    const newMessageRef = push(messagesRef);

    await set(newMessageRef, {
      text: message.trim(),
      createdAt: new Date().toISOString(),
      authorEmail: user.email,
      authorId: user.uid,
    });

    setMessage("");
  }

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Write a message..."
      />
      <button type="submit">Post</button>
    </form>
  );
}

export default Composer;
