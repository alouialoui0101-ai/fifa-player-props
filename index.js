// ============================================================
// 📁 App.js — Composant racine
//    • Importe et rend PlayersList
// ============================================================

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayersList";
import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      {/* ── En-tête ── */}
      <div className="title-bar">
        <h1>⚽ FIFA PLAYERS</h1>
        <p>ULTIMATE TEAM · CHECKPOINT GOMYCODE</p>
      </div>

      {/* ── Liste des joueurs ── */}
      <PlayersList />
    </div>
  );
};

export default App;
