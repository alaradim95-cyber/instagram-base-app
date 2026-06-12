import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import AuthForm from "./components/AuthForm";
import Composer from "./components/Composer";
import NewsFeed from "./components/NewsFeed";
import "./App.css";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [shouldRenderAuthForm, setShouldRenderAuthForm] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setLoggedInUser(user);
      setShouldRenderAuthForm(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <main className="app">
      <section className="chat-card">
        <header className="chat-header">
          <h1>Tamkeengram</h1>
          <p>Firebase authenticated realtime chat</p>

          {loggedInUser && (
            <div className="user-bar">
              <span>{loggedInUser.email}</span>
              <button type="button" onClick={() => signOut(auth)}>
                Sign Out
              </button>
            </div>
          )}
        </header>

        {shouldRenderAuthForm ? (
          <AuthForm onCancel={() => setShouldRenderAuthForm(false)} />
        ) : (
          <>
            {!loggedInUser && (
              <div className="login-panel">
                <p>You can read the feed, but you must sign in to post.</p>
                <button
                  type="button"
                  onClick={() => setShouldRenderAuthForm(true)}
                >
                  Create Account or Sign In
                </button>
              </div>
            )}

            <NewsFeed />

            {loggedInUser && <Composer user={loggedInUser} />}
          </>
        )}
      </section>
    </main>
  );
}

export default App;
