import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, provider } from "../firebase";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔐 Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  // 🔐 Login
  const handleLogin = async () => {
    try {
      const res = await signInWithPopup(auth, provider);
      setUser(res.user);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔓 Logout
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <nav style={{ background: "black", color: "white" }}>

      <div style={{
        maxWidth: "1100px",
        margin: "auto",
        padding: "15px 20px",
        display: "flex",
        alignItems: "center"
      }}>

        {/* LEFT */}
        <div style={{ flex: 1 }}>
          <h2>PasteApp 🚀</h2>
        </div>

        {/* CENTER */}
        {!isMobile && (
          <div style={{ flex: 1 }}>
            <div className="menu">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/create">Create</NavLink>
              <NavLink to="/pastes">Pastes</NavLink>
              <NavLink to="/dashboard">Dashboard</NavLink>
            </div>
          </div>
        )}

        {/* RIGHT */}
        <div style={{ flex: 1, textAlign: "right" }}>

          {/* 👤 USER */}
          {user ? (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              
              <img
                src={user.photoURL}
                alt="user"
                style={{
                  width: "35px",
                  height: "35px",
                  borderRadius: "50%",
                  border: "2px solid yellow"
                }}
              />

              <button onClick={handleLogout} className="btn">
                Logout
              </button>

            </div>
          ) : (
            <button onClick={handleLogin} className="btn">
              Login
            </button>
          )}

          {/* 📱 Mobile Button */}
          {isMobile && (
            <button
              onClick={() => setOpen(!open)}
              style={{ marginLeft: "10px" }}
            >
              ☰
            </button>
          )}
        </div>

      </div>

      {/* MOBILE MENU */}
      {isMobile && open && (
        <div className="menu" style={{ flexDirection: "column", padding: "10px" }}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/create">Create</NavLink>
          <NavLink to="/pastes">Pastes</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;