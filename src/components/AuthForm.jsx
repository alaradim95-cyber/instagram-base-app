import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../firebase";

function AuthForm({ onCancel }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      if (isCreatingAccount) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      setEmail("");
      setPassword("");
      onCancel();
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleGoogleSignIn() {
    setError("");

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onCancel();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section className="auth-card">
      <h2>{isCreatingAccount ? "Create Account" : "Sign In"}</h2>

      <button className="google-button" type="button" onClick={handleGoogleSignIn}>
        Continue with Google
      </button>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          required
        />

        <button type="submit">
          {isCreatingAccount ? "Create Account" : "Sign In"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <button
        className="text-button"
        type="button"
        onClick={() => setIsCreatingAccount(!isCreatingAccount)}
      >
        {isCreatingAccount
          ? "Already have an account? Sign in"
          : "Need an account? Create one"}
      </button>

      <button className="text-button" type="button" onClick={onCancel}>
        Back to feed
      </button>
    </section>
  );
}

export default AuthForm;
