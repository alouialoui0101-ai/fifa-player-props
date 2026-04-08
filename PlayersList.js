// ============================================================
// 📁 Player.js — Composant carte joueur FIFA (react-bootstrap)
//    • Déstructuration de tous les props
//    • defaultProps définis pour chaque attribut
//    • Style inline appliqué sur la carte
// ============================================================

import React, { useState } from "react";
import { Card, Badge } from "react-bootstrap";

// ── Déstructuration de tous les attributs du joueur ──────────
const Player = ({
  nom,
  poste,
  equipe,
  nationalite,
  drapeau,
  numeromaillot,
  age,
  note,
  image,
  vitesse,
  tir,
  passe,
  dribble,
  defense,
  physique,
}) => {
  const [imgOk, setImgOk] = useState(true);

  // Couleur de la note selon la valeur
  const noteColor =
    note >= 90 ? "#f0d060" : note >= 85 ? "#c9a227" : "#a8c0d0";

  // Initiales pour le fallback image
  const initials = nom
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  // ── Styles inline ─────────────────────────────────────────
  const styles = {
    card: {
      width: "200px",
      background: "linear-gradient(160deg, #1a2c50 0%, #0d1a30 60%, #091422 100%)",
      border: "1px solid rgba(201,162,39,0.35)",
      borderRadius: "12px",
      overflow: "hidden",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
      position: "relative",
      fontFamily: "'Rajdhani', sans-serif",
    },
    goldLine: {
      height: "3px",
      background:
        "linear-gradient(90deg, transparent, #c9a227, #f0d060, #c9a227, transparent)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      padding: "10px 12px 0",
    },
    ratingBlock: {
      textAlign: "center",
      lineHeight: 1,
    },
    score: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "32px",
      color: noteColor,
      lineHeight: 1,
    },
    posteLabel: {
      fontSize: "11px",
      fontWeight: 700,
      color: "#c9a227",
      letterSpacing: "1px",
    },
    flag: {
      fontSize: "22px",
    },
    imgWrap: {
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end",
      height: "140px",
      overflow: "hidden",
      marginTop: "4px",
    },
    playerImg: {
      width: "130px",
      height: "130px",
      objectFit: "cover",
      objectPosition: "top",
      filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.7))",
    },
    imgFallback: {
      width: "90px",
      height: "90px",
      borderRadius: "50%",
      background: "rgba(201,162,39,0.1)",
      border: "2px solid rgba(201,162,39,0.35)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "30px",
      color: "#c9a227",
    },
    cardBottom: {
      background:
        "linear-gradient(0deg, rgba(5,12,25,0.97) 0%, rgba(10,22,40,0.85) 100%)",
      padding: "8px 10px 10px",
    },
    playerName: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "17px",
      color: "#f0e8c8",
      letterSpacing: "1.5px",
      textAlign: "center",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      marginBottom: "2px",
    },
    teamLine: {
      fontSize: "10px",
      color: "#7a9bb5",
      textAlign: "center",
      letterSpacing: "1px",
      marginBottom: "6px",
    },
    divider: {
      height: "1px",
      background:
        "linear-gradient(90deg, transparent, rgba(201,162,39,0.35), transparent)",
      margin: "5px 0",
    },
    statsRow: {
      display: "flex",
      justifyContent: "space-between",
    },
    stat: {
      flex: 1,
      textAlign: "center",
    },
    statVal: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "14px",
      color: "#f0d060",
      lineHeight: 1.1,
    },
    statLbl: {
      fontSize: "8px",
      color: "#5a7a99",
      letterSpacing: "0.5px",
    },
    numBadge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      // (le drapeau est maintenant en haut à droite, le badge de numéro est overlayed)
    },
  };

  const stats = [
    { lbl: "VIT", val: vitesse },
    { lbl: "TIR", val: tir },
    { lbl: "PAS", val: passe },
    { lbl: "DRI", val: dribble },
    { lbl: "DEF", val: defense },
    { lbl: "PHY", val: physique },
  ];

  return (
    <Card
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.04)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(201,162,39,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Ligne dorée supérieure */}
      <div style={styles.goldLine} />

      {/* En-tête : Note + Poste | Drapeau */}
      <div style={styles.header}>
        <div style={styles.ratingBlock}>
          <div style={styles.score}>{note}</div>
          <div style={styles.posteLabel}>{poste}</div>
        </div>
        <div style={styles.flag}>{drapeau}</div>
      </div>

      {/* Photo du joueur */}
      <div style={styles.imgWrap}>
        {image && imgOk ? (
          <img
            src={image}
            alt={nom}
            style={styles.playerImg}
            onError={() => setImgOk(false)}
          />
        ) : (
          <div style={styles.imgFallback}>{initials}</div>
        )}
      </div>

      {/* Bas de carte : nom, équipe, stats */}
      <Card.Body style={styles.cardBottom}>
        <div style={styles.playerName}>{nom}</div>
        <div style={styles.teamLine}>
          {equipe} · {age} ans · #{numeromaillot}
        </div>
        <div style={styles.divider} />
        <div style={styles.statsRow}>
          {stats.map((s) => (
            <div key={s.lbl} style={styles.stat}>
              <div style={styles.statVal}>{s.val}</div>
              <div style={styles.statLbl}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

// ── defaultProps : valeurs par défaut pour chaque attribut ───
Player.defaultProps = {
  nom: "Joueur Inconnu",
  poste: "?",
  equipe: "Équipe inconnue",
  nationalite: "Inconnue",
  drapeau: "🏳️",
  numeromaillot: 0,
  age: 0,
  note: 75,
  image: null,
  vitesse: 75,
  tir: 75,
  passe: 75,
  dribble: 75,
  defense: 75,
  physique: 75,
};

export default Player;
