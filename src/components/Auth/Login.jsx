import React from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../../firebaseConfig";
import { useState, useEffect } from "react";

export default function Login() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user_v1");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("user_v1", JSON.stringify(user));
    else localStorage.removeItem("user_v1");
  }, [user]);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const profile = result.user;
      setUser({
        name: profile.displayName,
        email: profile.email,
        photo: profile.photoURL,
      });
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="login-container">
      {user ? (
        <div className="user-info">
          <img src={user.photo} alt="User" width="40" height="40" style={{ borderRadius: "50%" }} />
          <span>{user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Sign in with Google</button>
      )}
    </div>
  );
}
