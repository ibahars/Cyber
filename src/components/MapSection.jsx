import { getPlayer } from "../utils/storage";

const levelData = [
  {
    id: 1,
    title: "Level 1",
    subtitle: "Başlangıç",
    description: "Güçlü şifre oluşturmayı öğren",
    icon: "🌱",
  },
  {
    id: 2,
    title: "Level 2",
    subtitle: "Orta Seviye",
    description: "Gizlilik ayarlarını kontrol etmeyi öğren",
    icon: "⚡",
  },
  {
    id: 3,
    title: "Level 3",
    subtitle: "İleri Seviye",
    description: "Tehditleri doğru önlemlerle eşleştir",
    icon: "🔥",
  },
];

export default function MapSection({ onNavigate, student }) {
  const player = getPlayer(student?.studentNumber || "");
  const unlockedLevels = player.unlockedLevels || [1];

  const levels = levelData.map((l) => ({
    ...l,
    unlocked: unlockedLevels.includes(l.id),
  }));

  return (
    <div style={styles.root}>
      <div style={styles.titleWrap}>
        <h2 style={styles.title}>Oyun Haritası</h2>
        <p style={styles.subtitle}>Seviyeleri tamamlayarak ilerle</p>
      </div>

      <div style={styles.mapWrap}>
        <div style={styles.road} />
        <div style={styles.levelList}>
          {levels.map((level, index) => (
            <div
              key={level.id}
              style={{
                ...styles.levelRow,
                flexDirection: index % 2 === 0 ? "row" : "row-reverse",
              }}
            >
              <div style={styles.dotWrap}>
                <div
                  style={{
                    ...styles.dot,
                    ...(level.unlocked ? styles.dotUnlocked : styles.dotLocked),
                  }}
                />
              </div>

              <div
                style={{
                  ...styles.card,
                  ...(level.unlocked ? styles.cardUnlocked : styles.cardLocked),
                }}
                onClick={() => level.unlocked && onNavigate(`level${level.id}`)}
              >
                <div style={styles.cardTop}>
                  <span style={styles.icon}>{level.icon}</span>
                  <div>
                    <div style={styles.levelTitle}>{level.title}</div>
                    <div style={styles.levelSubtitle}>{level.subtitle}</div>
                  </div>
                  {!level.unlocked && <span style={styles.lockIcon}>🔒</span>}
                </div>
                <p style={styles.levelDesc}>{level.description}</p>
                {level.unlocked && <div style={styles.playBtn}>Oyna →</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: { paddingBottom: 60 },
  titleWrap: { textAlign: "center", marginBottom: 48 },
  title: { fontSize: 28, fontWeight: 700, color: "#2d1a00", margin: "0 0 6px" },
  subtitle: { fontSize: 15, color: "#a06030", margin: 0 },
  mapWrap: { position: "relative", maxWidth: 700, margin: "0 auto" },
  road: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 4,
    background: "linear-gradient(to bottom, #ffb347, #ff8c42)",
    borderRadius: 4,
    transform: "translateX(-50%)",
    opacity: 0.4,
  },
  levelList: {
    display: "flex",
    flexDirection: "column",
    gap: 32,
    position: "relative",
    zIndex: 1,
  },
  levelRow: { display: "flex", alignItems: "center", gap: 0 },
  dotWrap: {
    width: "50%",
    display: "flex",
    justifyContent: "center",
    flexShrink: 0,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "4px solid #fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  dotUnlocked: { background: "linear-gradient(135deg, #ff8c42, #ffb347)" },
  dotLocked: { background: "#d0b090" },
  card: {
    width: "calc(50% - 32px)",
    borderRadius: 20,
    padding: "20px 24px",
    transition: "transform 0.2s, box-shadow 0.2s",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  cardUnlocked: {
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 4px 24px rgba(255,140,66,0.15)",
    cursor: "pointer",
  },
  cardLocked: {
    background: "rgba(255,255,255,0.4)",
    backdropFilter: "blur(8px)",
    cursor: "not-allowed",
    opacity: 0.6,
  },
  cardTop: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8 },
  icon: { fontSize: 28 },
  levelTitle: { fontSize: 16, fontWeight: 700, color: "#2d1a00" },
  levelSubtitle: { fontSize: 12, color: "#a06030", marginTop: 2 },
  lockIcon: { marginLeft: "auto", fontSize: 18 },
  levelDesc: {
    fontSize: 13,
    color: "#7a5030",
    margin: "0 0 12px",
    lineHeight: 1.5,
  },
  playBtn: {
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: 8,
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    fontSize: 13,
    fontWeight: 700,
    boxShadow: "0 2px 8px rgba(255,140,66,0.35)",
  },
};
