import { getPlayer } from "../utils/storage";

const BADGE_INFO = {
  gold: {
    label: "🥇 Altın Rozet",
    desc: "Level 1 — Hızlı ve güçlü şifre",
    color: "#f0c030",
  },
  silver: {
    label: "🥈 Gümüş Rozet",
    desc: "Level 1 — Harika performans",
    color: "#b0b0b0",
  },
  bronze: {
    label: "🥉 Bronz Rozet",
    desc: "Level 1 — İyi başlangıç",
    color: "#c08060",
  },
  gold2: {
    label: "🥇 Dedektif Rozeti",
    desc: "Level 2 — Tüm kartlar doğru",
    color: "#f0c030",
  },
  silver2: {
    label: "🥈 Gizlilik Uzmanı",
    desc: "Level 2 — Harika performans",
    color: "#b0b0b0",
  },
  bronze2: {
    label: "🥉 Güvenlik Çırağı",
    desc: "Level 2 — İyi başlangıç",
    color: "#c08060",
  },
  gold3: {
    label: "🥇 Siber Kahraman",
    desc: "Level 3 — Sıfır hatayla tamamladın",
    color: "#f0c030",
  },
  silver3: {
    label: "🥈 Güvenlik Uzmanı",
    desc: "Level 3 — Tüm tehditleri eşleştirdin",
    color: "#b0b0b0",
  },
  bronze3: {
    label: "🥉 Güvenlik Stajyeri",
    desc: "Level 3 — Yarıdan fazlası doğru",
    color: "#c08060",
  },
};

const LEVEL_INFO = {
  1: { label: "Level 1", subtitle: "Güçlü Şifre Ustası", icon: "🌱" },
  2: { label: "Level 2", subtitle: "Gizlilik Dedektifi", icon: "⚡" },
  3: { label: "Level 3", subtitle: "Tehdit Avcısı", icon: "🔥" },
};

const MAX_POINTS = 200;

export default function ProfilePage({ student }) {
  const player = getPlayer(student?.studentNumber || "");
  const totalBadges = player.badges?.length || 0;
  const completedLevels = player.completedLevels?.length || 0;
  const totalPoints = player.points || 0;

  const getRank = () => {
    if (totalPoints >= 150)
      return { label: "Siber Uzman", icon: "🏆", color: "#f0c030" };
    if (totalPoints >= 80)
      return { label: "Güvenlik Dedektifi", icon: "🔍", color: "#ff8c42" };
    if (totalPoints >= 30)
      return { label: "Güvenlik Stajyeri", icon: "🎓", color: "#60b030" };
    return { label: "Yeni Başlayan", icon: "🌱", color: "#a06030" };
  };

  const rank = getRank();
  const progressPercent = Math.min((totalPoints / MAX_POINTS) * 100, 100);

  return (
    <div style={styles.root}>
      {/* Profil Kartı */}
      <div style={styles.profileCard}>
        <div style={styles.avatarWrap}>
          <div style={styles.avatar}>
            {student?.firstName?.[0]?.toUpperCase() || "?"}
            {student?.lastName?.[0]?.toUpperCase() || ""}
          </div>
          <div style={{ ...styles.rankBadge, background: rank.color }}>
            {rank.icon}
          </div>
        </div>

        <div style={styles.nameWrap}>
          <h2 style={styles.name}>
            {student?.firstName} {student?.lastName}
          </h2>
          <div style={styles.studentNum}>#{student?.studentNumber}</div>
          <div style={{ ...styles.rankLabel, color: rank.color }}>
            {rank.label}
          </div>
        </div>

        {/* XP Bar */}
        <div style={styles.xpWrap}>
          <div style={styles.xpLabel}>
            <span>Genel İlerleme</span>
            <span>
              {totalPoints} / {MAX_POINTS} puan
            </span>
          </div>
          <div style={styles.xpBar}>
            <div style={{ ...styles.xpFill, width: `${progressPercent}%` }} />
          </div>
          <div style={styles.xpSub}>
            {totalPoints >= MAX_POINTS
              ? "Maksimum puana ulaştın! 🏆"
              : `Maksimuma ${MAX_POINTS - totalPoints} puan kaldı`}
          </div>
        </div>
      </div>

      {/* İstatistikler */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <span style={styles.statIcon}>⭐</span>
          <span style={styles.statNum}>{totalPoints}</span>
          <span style={styles.statLbl}>Toplam Puan</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statIcon}>🗺️</span>
          <span style={styles.statNum}>{completedLevels} / 3</span>
          <span style={styles.statLbl}>Tamamlanan Level</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statIcon}>🎖️</span>
          <span style={styles.statNum}>{totalBadges}</span>
          <span style={styles.statLbl}>Kazanılan Rozet</span>
        </div>
      </div>

      {/* Level Durumu */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🗺️ Level Durumu</h3>
        <div style={styles.levelList}>
          {[1, 2, 3].map((id) => {
            const info = LEVEL_INFO[id];
            const done = player.completedLevels?.includes(id);
            const unlocked = player.unlockedLevels?.includes(id);
            return (
              <div
                key={id}
                style={{
                  ...styles.levelRow,
                  ...(done
                    ? styles.levelRowDone
                    : !unlocked
                      ? styles.levelRowLocked
                      : {}),
                }}
              >
                <span style={styles.levelIcon}>{info.icon}</span>
                <div style={styles.levelText}>
                  <div style={styles.levelName}>
                    {info.label} — {info.subtitle}
                  </div>
                  <div style={styles.levelStatus}>
                    {done
                      ? "✅ Tamamlandı"
                      : unlocked
                        ? "🔓 Açık — Henüz oynanmadı"
                        : "🔒 Kilitli"}
                  </div>
                </div>
                {done && <div style={styles.levelDoneBadge}>✓</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Rozetler */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🎖️ Rozetlerim</h3>

        {totalBadges === 0 ? (
          <div style={styles.emptyBadge}>
            Henüz rozet kazanılmadı. Oyunları tamamla! 🚀
          </div>
        ) : (
          <div style={styles.badgeGrid}>
            {player.badges.map((b) => {
              const info = BADGE_INFO[b];
              if (!info) return null;
              return (
                <div
                  key={b}
                  style={{ ...styles.badgeCard, borderColor: info.color }}
                >
                  <div style={styles.badgeLabel}>{info.label}</div>
                  <div style={styles.badgeDesc}>{info.desc}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* Kilitli rozetler */}
        {Object.entries(BADGE_INFO).filter(
          ([key]) => !player.badges?.includes(key),
        ).length > 0 && (
          <>
            <div style={styles.lockedTitle}>Henüz Kazanılmayanlar</div>
            <div style={styles.lockedBadgeGrid}>
              {Object.entries(BADGE_INFO)
                .filter(([key]) => !player.badges?.includes(key))
                .map(([key, info]) => (
                  <div key={key} style={styles.lockedBadge}>
                    <span style={styles.lockedIcon}>🔒</span>
                    <span style={styles.lockedLabel}>{info.label}</span>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  root: { paddingBottom: 60 },

  profileCard: {
    background: "rgba(255,255,255,0.78)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: 24,
    padding: "32px",
    boxShadow: "0 8px 40px rgba(255,140,66,0.15)",
    border: "1px solid rgba(255,255,255,0.6)",
    marginBottom: 20,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
  },
  avatarWrap: { position: "relative" },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    fontWeight: 700,
    color: "#fff",
    boxShadow: "0 4px 20px rgba(255,140,66,0.4)",
  },
  rankBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    border: "3px solid #fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  nameWrap: { textAlign: "center" },
  name: { fontSize: 22, fontWeight: 700, color: "#2d1a00", margin: "0 0 4px" },
  studentNum: { fontSize: 13, color: "#a06030", marginBottom: 6 },
  rankLabel: { fontSize: 14, fontWeight: 700 },

  xpWrap: { width: "100%", maxWidth: 400 },
  xpLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    fontWeight: 600,
    color: "#7a3e10",
    marginBottom: 6,
  },
  xpBar: {
    height: 10,
    background: "rgba(255,180,100,0.2)",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 4,
  },
  xpFill: {
    height: "100%",
    background: "linear-gradient(90deg, #ff8c42, #ffb347)",
    borderRadius: 10,
    transition: "width 0.6s",
  },
  xpSub: { fontSize: 12, color: "#a06030", textAlign: "center" },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    background: "rgba(255,255,255,0.78)",
    backdropFilter: "blur(12px)",
    borderRadius: 18,
    padding: "20px 12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    boxShadow: "0 4px 16px rgba(255,140,66,0.1)",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  statIcon: { fontSize: 28 },
  statNum: { fontSize: 26, fontWeight: 700, color: "#ff8c42" },
  statLbl: {
    fontSize: 12,
    fontWeight: 600,
    color: "#a06030",
    textAlign: "center",
  },

  section: {
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: 20,
    padding: "24px",
    marginBottom: 16,
    boxShadow: "0 4px 20px rgba(255,140,66,0.1)",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#2d1a00",
    margin: "0 0 16px",
  },

  levelList: { display: "flex", flexDirection: "column", gap: 10 },
  levelRow: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "14px 16px",
    borderRadius: 14,
    background: "rgba(255,200,150,0.15)",
    border: "1.5px solid rgba(255,180,100,0.3)",
  },
  levelRowDone: {
    background: "rgba(96,176,48,0.1)",
    border: "1.5px solid rgba(96,176,48,0.35)",
  },
  levelRowLocked: { opacity: 0.5 },
  levelIcon: { fontSize: 24 },
  levelText: { flex: 1 },
  levelName: { fontSize: 14, fontWeight: 700, color: "#2d1a00" },
  levelStatus: { fontSize: 12, color: "#a06030", marginTop: 2 },
  levelDoneBadge: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #60b030, #80d050)",
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(96,176,48,0.4)",
  },

  emptyBadge: {
    fontSize: 14,
    color: "#a06030",
    textAlign: "center",
    padding: "20px",
    background: "rgba(255,180,100,0.1)",
    borderRadius: 12,
  },
  badgeGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 16,
  },
  badgeCard: {
    borderRadius: 14,
    padding: "14px 16px",
    background: "rgba(255,248,220,0.8)",
    border: "2px solid",
    textAlign: "center",
  },
  badgeLabel: {
    fontSize: 15,
    fontWeight: 700,
    color: "#7a5000",
    marginBottom: 4,
  },
  badgeDesc: { fontSize: 12, color: "#a07020" },

  lockedTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: "#a06030",
    marginBottom: 8,
    marginTop: 4,
  },
  lockedBadgeGrid: { display: "flex", gap: 8, flexWrap: "wrap" },
  lockedBadge: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 12px",
    borderRadius: 20,
    background: "rgba(0,0,0,0.05)",
    opacity: 0.5,
  },
  lockedIcon: { fontSize: 14 },
  lockedLabel: { fontSize: 12, fontWeight: 600, color: "#7a3e10" },
};
