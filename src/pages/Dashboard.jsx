import { useState } from "react";
import MapSection from "../components/MapSection";
import LeaderboardPage from "./LeaderboardPage";
import ProfilePage from "./ProfilePage";

export default function Dashboard({ student, onNavigate }) {
  const [activeTab, setActiveTab] = useState("map");

  return (
    <div style={styles.root}>
      <div style={{ ...styles.blob, ...styles.blob1 }} />
      <div style={{ ...styles.blob, ...styles.blob2 }} />

      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span style={styles.logoText}>CyBet</span>
          </div>

          <nav style={styles.nav}>
            <button
              style={{
                ...styles.navBtn,
                ...(activeTab === "map" ? styles.navBtnActive : {}),
              }}
              onClick={() => setActiveTab("map")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" y1="3" x2="9" y2="18" />
                <line x1="15" y1="6" x2="15" y2="21" />
              </svg>
              Harita
            </button>
            <button
              style={{
                ...styles.navBtn,
                ...(activeTab === "leaderboard" ? styles.navBtnActive : {}),
              }}
              onClick={() => setActiveTab("leaderboard")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Liderlik
            </button>
            <button
              style={{
                ...styles.navBtn,
                ...(activeTab === "profile" ? styles.navBtnActive : {}),
              }}
              onClick={() => setActiveTab("profile")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Profil
            </button>
          </nav>

          <div style={styles.studentBadge}>
            <span style={styles.studentName}>
              {student.firstName} {student.lastName}
            </span>
            <span style={styles.studentNum}>#{student.studentNumber}</span>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        {activeTab === "map" && (
          <MapSection onNavigate={onNavigate} student={student} />
        )}
        {activeTab === "leaderboard" && <LeaderboardPage student={student} />}
        {activeTab === "profile" && <ProfilePage student={student} />}
      </main>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #fff4ed 0%, #ffe8d6 50%, #ffd6b8 100%)",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  blob: {
    position: "fixed",
    borderRadius: "50%",
    filter: "blur(60px)",
    opacity: 0.25,
    pointerEvents: "none",
    zIndex: 0,
  },
  blob1: {
    width: 500,
    height: 500,
    background: "#ffb347",
    top: -150,
    left: -150,
  },
  blob2: {
    width: 400,
    height: 400,
    background: "#ff8c42",
    bottom: -100,
    right: -100,
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(255,180,100,0.25)",
    boxShadow: "0 2px 20px rgba(255,140,66,0.1)",
  },
  headerInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 24px",
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: { display: "flex", alignItems: "center", gap: 10 },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(255,140,66,0.4)",
  },
  logoText: {
    fontSize: 20,
    fontWeight: 700,
    color: "#2d1a00",
    letterSpacing: "-0.5px",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    background: "rgba(255,200,150,0.15)",
    borderRadius: 14,
    padding: "4px",
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 18px",
    borderRadius: 10,
    border: "none",
    background: "transparent",
    color: "#a06030",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  navBtnActive: {
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    boxShadow: "0 2px 10px rgba(255,140,66,0.4)",
  },
  studentBadge: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
  },
  studentName: { fontSize: 13, fontWeight: 700, color: "#2d1a00" },
  studentNum: { fontSize: 11, color: "#a06030" },
  main: {
    position: "relative",
    zIndex: 1,
    maxWidth: 1100,
    margin: "0 auto",
    padding: "40px 24px",
  },
  comingSoon: {
    textAlign: "center",
    marginTop: 100,
    fontSize: 18,
    color: "#a06030",
    fontWeight: 600,
  },
};
