import { useState } from "react";

const STORAGE_KEY = "cybet_players";

function getAllPlayers() {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  return Object.entries(all).map(([studentNumber, data]) => ({
    studentNumber,
    ...data,
  }));
}

const BADGE_LABELS = {
  gold: "🥇 Altın",
  silver: "🥈 Gümüş",
  bronze: "🥉 Bronz",
  gold2: "🥇 Dedektif",
  silver2: "🥈 Gizlilik Uzmanı",
  bronze2: "🥉 Güvenlik Çırağı",
};

export default function LeaderboardPage({ student }) {
  const [filter, setFilter] = useState("points"); // points | badges | levels

  const players = getAllPlayers().sort((a, b) => {
    if (filter === "points") return (b.points || 0) - (a.points || 0);
    if (filter === "badges")
      return (b.badges?.length || 0) - (a.badges?.length || 0);
    if (filter === "levels")
      return (
        (b.completedLevels?.length || 0) - (a.completedLevels?.length || 0)
      );
    return 0;
  });

  const getMedal = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  const isMe = (p) => p.studentNumber === student?.studentNumber;

  return (
    <div style={styles.root}>
      <div style={styles.titleWrap}>
        <h2 style={styles.title}>🏆 Liderlik Tablosu</h2>
        <p style={styles.subtitle}>En iyi oyuncular burada sıralanır</p>
      </div>

      {/* Filtre */}
      <div style={styles.filterRow}>
        {[
          { key: "points", label: "⭐ Puana Göre" },
          { key: "badges", label: "🎖️ Rozete Göre" },
          { key: "levels", label: "🗺️ Seviyeye Göre" },
        ].map((f) => (
          <button
            key={f.key}
            style={{
              ...styles.filterBtn,
              ...(filter === f.key ? styles.filterBtnActive : {}),
            }}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Podium — ilk 3 */}
      {players.length >= 3 && (
        <div style={styles.podium}>
          {/* 2. */}
          <div style={styles.podiumItem}>
            <div style={{ ...styles.podiumAvatar, ...styles.podiumSilver }}>
              🥈
            </div>
            <div style={styles.podiumName}>
              {players[1].firstName || players[1].studentNumber}
            </div>
            <div style={styles.podiumVal}>
              {filter === "points" && `${players[1].points || 0} puan`}
              {filter === "badges" && `${players[1].badges?.length || 0} rozet`}
              {filter === "levels" &&
                `${players[1].completedLevels?.length || 0} level`}
            </div>
            <div
              style={{
                ...styles.podiumBlock,
                height: 70,
                background: "linear-gradient(180deg, #e0e0e0, #c0c0c0)",
              }}
            />
          </div>

          {/* 1. */}
          <div style={{ ...styles.podiumItem, marginBottom: 0 }}>
            <div style={{ ...styles.podiumAvatar, ...styles.podiumGold }}>
              🥇
            </div>
            <div style={{ ...styles.podiumName, fontSize: 16 }}>
              {players[0].firstName || players[0].studentNumber}
            </div>
            <div style={{ ...styles.podiumVal, fontWeight: 800 }}>
              {filter === "points" && `${players[0].points || 0} puan`}
              {filter === "badges" && `${players[0].badges?.length || 0} rozet`}
              {filter === "levels" &&
                `${players[0].completedLevels?.length || 0} level`}
            </div>
            <div
              style={{
                ...styles.podiumBlock,
                height: 100,
                background: "linear-gradient(180deg, #ffe066, #f0c030)",
              }}
            />
          </div>

          {/* 3. */}
          <div style={styles.podiumItem}>
            <div style={{ ...styles.podiumAvatar, ...styles.podiumBronze }}>
              🥉
            </div>
            <div style={styles.podiumName}>
              {players[2].firstName || players[2].studentNumber}
            </div>
            <div style={styles.podiumVal}>
              {filter === "points" && `${players[2].points || 0} puan`}
              {filter === "badges" && `${players[2].badges?.length || 0} rozet`}
              {filter === "levels" &&
                `${players[2].completedLevels?.length || 0} level`}
            </div>
            <div
              style={{
                ...styles.podiumBlock,
                height: 50,
                background: "linear-gradient(180deg, #e8b090, #c08060)",
              }}
            />
          </div>
        </div>
      )}

      {/* Liste */}
      {players.length === 0 ? (
        <div style={styles.empty}>Henüz hiç oyuncu yok. İlk sen ol! 🚀</div>
      ) : (
        <div style={styles.list}>
          {players.map((p, index) => (
            <div
              key={p.studentNumber}
              style={{
                ...styles.row,
                ...(isMe(p) ? styles.rowMe : {}),
                ...(index === 0 ? styles.rowFirst : {}),
              }}
            >
              <div style={styles.rank}>{getMedal(index)}</div>

              <div style={styles.playerInfo}>
                <div style={styles.playerName}>
                  {p.firstName && p.lastName
                    ? `${p.firstName} ${p.lastName}`
                    : p.studentNumber}
                  {isMe(p) && <span style={styles.meTag}>Sen</span>}
                </div>
                <div style={styles.playerSub}>#{p.studentNumber}</div>
              </div>

              <div style={styles.statGroup}>
                <div style={styles.stat}>
                  <span style={styles.statVal}>{p.points || 0}</span>
                  <span style={styles.statLabel}>puan</span>
                </div>
                <div style={styles.stat}>
                  <span style={styles.statVal}>
                    {p.completedLevels?.length || 0}
                  </span>
                  <span style={styles.statLabel}>level</span>
                </div>
                <div style={styles.stat}>
                  <span style={styles.statVal}>{p.badges?.length || 0}</span>
                  <span style={styles.statLabel}>rozet</span>
                </div>
              </div>

              <div style={styles.badgeRow}>
                {(p.badges || []).slice(0, 3).map((b) => (
                  <span key={b} style={styles.badgePill}>
                    {BADGE_LABELS[b] || b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  root: { paddingBottom: 60 },
  titleWrap: { textAlign: "center", marginBottom: 32 },
  title: { fontSize: 28, fontWeight: 700, color: "#2d1a00", margin: "0 0 6px" },
  subtitle: { fontSize: 15, color: "#a06030", margin: 0 },

  filterRow: {
    display: "flex",
    justifyContent: "center",
    gap: 8,
    marginBottom: 36,
    flexWrap: "wrap",
  },
  filterBtn: {
    padding: "8px 18px",
    borderRadius: 20,
    border: "1.5px solid #f0c9a0",
    background: "rgba(255,255,255,0.7)",
    color: "#a06030",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  filterBtnActive: {
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    border: "1.5px solid transparent",
    boxShadow: "0 2px 10px rgba(255,140,66,0.35)",
  },

  // Podium
  podium: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 12,
    marginBottom: 36,
  },
  podiumItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    marginBottom: 0,
  },
  podiumAvatar: {
    width: 52,
    height: 52,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    marginBottom: 4,
    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
  },
  podiumGold: { background: "linear-gradient(135deg, #ffe066, #f0c030)" },
  podiumSilver: { background: "linear-gradient(135deg, #e8e8e8, #c0c0c0)" },
  podiumBronze: { background: "linear-gradient(135deg, #e8b090, #c08060)" },
  podiumName: {
    fontSize: 14,
    fontWeight: 700,
    color: "#2d1a00",
    textAlign: "center",
    maxWidth: 90,
  },
  podiumVal: { fontSize: 12, color: "#a06030", fontWeight: 600 },
  podiumBlock: { width: 90, borderRadius: "8px 8px 0 0", marginTop: 8 },

  // Liste
  list: { display: "flex", flexDirection: "column", gap: 10 },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: 16,
    padding: "16px 20px",
    border: "1px solid rgba(255,255,255,0.6)",
    boxShadow: "0 2px 12px rgba(255,140,66,0.08)",
    transition: "transform 0.15s",
    flexWrap: "wrap",
  },
  rowMe: {
    border: "2px solid #ff8c42",
    background: "rgba(255,240,220,0.85)",
    boxShadow: "0 4px 20px rgba(255,140,66,0.2)",
  },
  rowFirst: {
    background: "rgba(255,248,220,0.9)",
    border: "2px solid #f0c030",
  },

  rank: {
    fontSize: 20,
    fontWeight: 700,
    minWidth: 36,
    textAlign: "center",
    color: "#a06030",
  },
  playerInfo: { flex: 1, minWidth: 120 },
  playerName: {
    fontSize: 15,
    fontWeight: 700,
    color: "#2d1a00",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  meTag: {
    fontSize: 11,
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    padding: "2px 8px",
    borderRadius: 10,
    fontWeight: 700,
  },
  playerSub: { fontSize: 12, color: "#a06030", marginTop: 2 },

  statGroup: { display: "flex", gap: 16 },
  stat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
  },
  statVal: { fontSize: 16, fontWeight: 700, color: "#ff8c42" },
  statLabel: { fontSize: 11, color: "#a06030", fontWeight: 600 },

  badgeRow: { display: "flex", gap: 6, flexWrap: "wrap" },
  badgePill: {
    fontSize: 11,
    background: "rgba(255,180,100,0.2)",
    border: "1px solid rgba(255,180,100,0.4)",
    borderRadius: 12,
    padding: "3px 8px",
    color: "#7a3e10",
    fontWeight: 600,
  },

  empty: {
    textAlign: "center",
    marginTop: 60,
    fontSize: 16,
    color: "#a06030",
    fontWeight: 600,
    background: "rgba(255,255,255,0.6)",
    borderRadius: 16,
    padding: "40px",
  },
};
