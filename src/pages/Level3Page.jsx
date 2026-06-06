import { useState, useEffect, useRef } from "react";
import { addResult } from "../utils/storage";

const PAIRS = [
  {
    id: 1,
    threat: "Hesabına yetkisiz giriş denemesi",
    solution: "İki faktörlü doğrulama aç",
    threatIcon: "🔓",
    solutionIcon: "🔐",
  },
  {
    id: 2,
    threat: "Sahte e-posta ile şifre çalma girişimi",
    solution: "Gönderen adresi kontrol et",
    threatIcon: "📧",
    solutionIcon: "🔍",
  },
  {
    id: 3,
    threat: "Herkese açık WiFi'de veri ele geçirme",
    solution: "VPN kullan",
    threatIcon: "📡",
    solutionIcon: "🛡️",
  },
  {
    id: 4,
    threat: "Kötü amaçlı uygulama veri çalıyor",
    solution: "Uygulama izinlerini kısıtla",
    threatIcon: "📱",
    solutionIcon: "⚙️",
  },
  {
    id: 5,
    threat: "Zayıf şifre kırma saldırısı",
    solution: "Güçlü ve uzun şifre oluştur",
    threatIcon: "🔑",
    solutionIcon: "💪",
  },
  {
    id: 6,
    threat: "Sosyal medyada konum paylaşımı",
    solution: "Konum paylaşımını kapat",
    threatIcon: "📍",
    solutionIcon: "🚫",
  },
];

const TOTAL_TIME = 120;
const POINTS_PER_MATCH = 15;
const TIME_BONUS_THRESHOLD = 60;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Level3Page({ student, onBack, onLevelComplete }) {
  const [phase, setPhase] = useState("intro");
  const [threats, setThreats] = useState([]);
  const [solutions, setSolutions] = useState([]);
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [matched, setMatched] = useState([]); // eşleşen id'ler
  const [wrong, setWrong] = useState([]); // yanlış seçim animasyonu
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [elapsed, setElapsed] = useState(0);
  const [finalResult, setFinalResult] = useState(null);
  const [celebrate, setCelebrate] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const shuffledPairs = shuffle(PAIRS).slice(0, 5);
    setThreats(shuffle(shuffledPairs));
    setSolutions(shuffle(shuffledPairs));
  }, []);

  useEffect(() => {
    if (phase === "game" && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
        setElapsed((e) => e + 1);
      }, 1000);
    } else if (timeLeft === 0 && phase === "game") {
      finishGame(true);
    }
    return () => clearInterval(intervalRef.current);
  }, [phase, timeLeft]);

  // Eşleşme kontrolü
  useEffect(() => {
    if (selectedThreat !== null && selectedSolution !== null) {
      if (selectedThreat === selectedSolution) {
        // Doğru eşleşme
        setMatched((prev) => [...prev, selectedThreat]);
        setScore((s) => s + POINTS_PER_MATCH);
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 600);
        setSelectedThreat(null);
        setSelectedSolution(null);

        // Tüm eşleşmeler tamamlandı mı?
        if (matched.length + 1 >= threats.length) {
          setTimeout(() => finishGame(false), 500);
        }
      } else {
        // Yanlış eşleşme
        setWrong([selectedThreat, selectedSolution]);
        setMistakes((m) => m + 1);
        setTimeout(() => {
          setWrong([]);
          setSelectedThreat(null);
          setSelectedSolution(null);
        }, 800);
      }
    }
  }, [selectedThreat, selectedSolution]);

  const startGame = () => setPhase("game");

  const handleThreatClick = (id) => {
    if (matched.includes(id) || wrong.length > 0) return;
    setSelectedThreat(id === selectedThreat ? null : id);
  };

  const handleSolutionClick = (id) => {
    if (matched.includes(id) || wrong.length > 0) return;
    setSelectedSolution(id === selectedSolution ? null : id);
  };

  const finishGame = (timeout) => {
    clearInterval(intervalRef.current);
    const timeBonus = !timeout && elapsed <= TIME_BONUS_THRESHOLD ? 20 : 0;
    const mistakePenalty = Math.min(mistakes * 5, 30);
    const totalScore = Math.max(0, score + timeBonus - mistakePenalty);
    const badge = getBadge(matched.length, threats.length, mistakes);
    const player = addResult(student.studentNumber, 3, totalScore, badge?.id);
    if (!timeout && matched.length > 0) onLevelComplete(4);
    setFinalResult({
      totalScore,
      badge,
      player,
      timeBonus,
      mistakePenalty,
      timeout,
    });
    setPhase("result");
  };

  const getBadge = (matchCount, total, mistakeCount) => {
    if (matchCount === total && mistakeCount === 0)
      return {
        id: "gold3",
        label: "🥇 Siber Kahraman",
        desc: "Sıfır hatayla tüm tehditleri eşleştirdin!",
      };
    if (matchCount === total)
      return {
        id: "silver3",
        label: "🥈 Güvenlik Uzmanı",
        desc: "Tüm tehditleri eşleştirdin!",
      };
    if (matchCount >= Math.ceil(total / 2))
      return {
        id: "bronze3",
        label: "🥉 Güvenlik Stajyeri",
        desc: "Yarıdan fazlasını doğru eşleştirdin!",
      };
    return null;
  };

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const getCardStyle = (id, type) => {
    const isMatched = matched.includes(id);
    const isWrong = wrong.includes(id);
    const isSelected =
      type === "threat" ? selectedThreat === id : selectedSolution === id;

    if (isMatched) return { ...styles.card, ...styles.cardMatched };
    if (isWrong) return { ...styles.card, ...styles.cardWrong };
    if (isSelected) return { ...styles.card, ...styles.cardSelected };
    return styles.card;
  };

  return (
    <div style={styles.root}>
      <div style={{ ...styles.blob, ...styles.blob1 }} />
      <div style={{ ...styles.blob, ...styles.blob2 }} />

      <header style={styles.header}>
        <div style={styles.headerInner}>
          <button style={styles.backBtn} onClick={onBack}>
            ← Geri Dön
          </button>
          <div style={styles.levelBadge}>🔥 Level 3 — Tehdit Avcısı</div>
          {phase === "game" && (
            <div
              style={{
                ...styles.timer,
                ...(timeLeft < 30 ? styles.timerDanger : {}),
              }}
            >
              ⏱ {formatTime(timeLeft)}
            </div>
          )}
          {phase !== "game" && <div style={{ width: 80 }} />}
        </div>
      </header>

      <main style={styles.main}>
        {/* INTRO */}
        {phase === "intro" && (
          <div style={styles.infoCard}>
            <div style={styles.introIcon}>🧩</div>
            <h2 style={styles.cardTitle}>Tehdit Avcısı</h2>
            <p style={styles.cardDesc}>
              Sol sütundaki <strong>tehditleri</strong> sağ sütundaki{" "}
              <strong>doğru önlemlerle</strong> eşleştir! Hızlı ve doğru
              eşleşmeler bonus puan kazandırır.
            </p>
            <div style={styles.infoGrid}>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>🧩</span>
                <span style={styles.infoLabel}>5 Eşleşme</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>⏱</span>
                <span style={styles.infoLabel}>2 Dakika</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>⚡</span>
                <span style={styles.infoLabel}>Hız Bonusu</span>
              </div>
            </div>
            <div style={styles.tipsBox}>
              <div style={styles.tipsTitle}>💡 Nasıl Oynanır?</div>
              <ul style={styles.tipsList}>
                <li>Soldan bir tehdit kartına tıkla</li>
                <li>Sağdan ona uygun önlemi seç</li>
                <li>Doğru eşleşme yeşile döner +15 puan</li>
                <li>60 saniyede bitirirsen +20 hız bonusu!</li>
                <li>Her yanlış eşleşme -5 puan</li>
              </ul>
            </div>
            <button style={styles.startBtn} onClick={startGame}>
              Oyunu Başlat 🚀
            </button>
          </div>
        )}

        {/* GAME */}
        {phase === "game" && (
          <div style={styles.gameWrap}>
            <div style={styles.gameTopBar}>
              <div style={styles.scoreDisplay}>⭐ {score} Puan</div>
              <div style={styles.progressPills}>
                {threats.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      ...styles.progressPill,
                      ...(matched.includes(t.id)
                        ? styles.progressPillDone
                        : {}),
                    }}
                  />
                ))}
              </div>
              <div style={styles.mistakesDisplay}>❌ {mistakes} Hata</div>
            </div>

            {celebrate && (
              <div style={styles.celebrateMsg}>
                ✅ Doğru Eşleşme! +{POINTS_PER_MATCH}
              </div>
            )}

            <div style={styles.columns}>
              {/* Sol — Tehditler */}
              <div style={styles.column}>
                <div style={styles.columnHeader}>⚠️ Tehditler</div>
                {threats.map((t) => (
                  <div
                    key={t.id}
                    style={getCardStyle(t.id, "threat")}
                    onClick={() => handleThreatClick(t.id)}
                  >
                    <span style={styles.cardIcon}>{t.threatIcon}</span>
                    <span style={styles.cardText}>{t.threat}</span>
                    {matched.includes(t.id) && (
                      <span style={styles.checkMark}>✓</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Orta — bağlantı çizgileri simgesi */}
              <div style={styles.middleCol}>
                {threats.map((t) => (
                  <div key={t.id} style={styles.connector}>
                    <div
                      style={{
                        ...styles.connectorLine,
                        ...(matched.includes(t.id)
                          ? styles.connectorLineDone
                          : {}),
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Sağ — Önlemler */}
              <div style={styles.column}>
                <div style={styles.columnHeader}>🛡️ Önlemler</div>
                {solutions.map((s) => (
                  <div
                    key={s.id}
                    style={getCardStyle(s.id, "solution")}
                    onClick={() => handleSolutionClick(s.id)}
                  >
                    <span style={styles.cardIcon}>{s.solutionIcon}</span>
                    <span style={styles.cardText}>{s.solution}</span>
                    {matched.includes(s.id) && (
                      <span style={styles.checkMark}>✓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.hintBox}>
              {selectedThreat && !selectedSolution && (
                <span>👆 Şimdi sağdan bir önlem seç</span>
              )}
              {!selectedThreat && <span>👈 Soldan bir tehdit kartı seç</span>}
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase === "result" && finalResult && (
          <div style={styles.infoCard}>
            <div style={styles.introIcon}>
              {finalResult.timeout
                ? "⏰"
                : finalResult.badge
                  ? finalResult.badge.label.split(" ")[0]
                  : "🎮"}
            </div>
            <h2 style={styles.cardTitle}>
              {finalResult.timeout ? "Süre Doldu!" : "Bulmaca Tamamlandı!"}
            </h2>

            <div style={styles.scoreCircle}>
              <span style={styles.scoreNum}>{finalResult.totalScore}</span>
              <span style={styles.scoreSub}>puan</span>
            </div>

            <div style={styles.resultGrid}>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Eşleşme</span>
                <span style={styles.resultBoxVal}>
                  {matched.length} / {threats.length}
                </span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Hata</span>
                <span style={styles.resultBoxVal}>
                  -{finalResult.mistakePenalty} puan
                </span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Hız Bonusu</span>
                <span style={styles.resultBoxVal}>
                  +{finalResult.timeBonus}
                </span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Toplam Puan</span>
                <span style={styles.resultBoxVal}>
                  {finalResult.player.points}
                </span>
              </div>
            </div>

            {finalResult.badge ? (
              <div style={styles.badgeWrap}>
                <div style={styles.badgeCard}>
                  <div style={styles.badgeLabel}>{finalResult.badge.label}</div>
                  <div style={styles.badgeDesc}>{finalResult.badge.desc}</div>
                </div>
              </div>
            ) : (
              <div style={styles.noBadge}>
                Bu sefer rozet kazanamadın. Tekrar dene! 💪
              </div>
            )}

            <button style={styles.startBtn} onClick={onBack}>
              Haritaya Dön 🗺️
            </button>
          </div>
        )}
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
    maxWidth: 1000,
    margin: "0 auto",
    padding: "0 24px",
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    padding: "8px 16px",
    borderRadius: 10,
    border: "1.5px solid #f0c9a0",
    background: "rgba(255,255,255,0.8)",
    color: "#a06030",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  levelBadge: { fontSize: 15, fontWeight: 700, color: "#2d1a00" },
  timer: {
    fontSize: 15,
    fontWeight: 700,
    color: "#ff8c42",
    background: "rgba(255,140,66,0.1)",
    padding: "6px 14px",
    borderRadius: 10,
  },
  timerDanger: { color: "#e05a2b", background: "rgba(224,90,43,0.15)" },
  main: {
    position: "relative",
    zIndex: 1,
    maxWidth: 1000,
    margin: "0 auto",
    padding: "32px 24px 60px",
  },

  infoCard: {
    maxWidth: 600,
    margin: "0 auto",
    background: "rgba(255,255,255,0.78)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: 24,
    padding: "40px",
    boxShadow: "0 8px 40px rgba(255,140,66,0.15)",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  introIcon: { fontSize: 56, textAlign: "center", marginBottom: 16 },
  cardTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: "#2d1a00",
    textAlign: "center",
    margin: "0 0 12px",
  },
  cardDesc: {
    fontSize: 15,
    color: "#7a5030",
    textAlign: "center",
    lineHeight: 1.6,
    margin: "0 0 28px",
  },
  infoGrid: {
    display: "flex",
    justifyContent: "center",
    gap: 16,
    marginBottom: 28,
  },
  infoBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    background: "rgba(255,180,100,0.15)",
    borderRadius: 14,
    padding: "14px 20px",
    minWidth: 80,
  },
  infoIcon: { fontSize: 22 },
  infoLabel: { fontSize: 13, fontWeight: 600, color: "#7a3e10" },
  tipsBox: {
    background: "rgba(255,200,150,0.2)",
    borderRadius: 14,
    padding: "16px 20px",
    marginBottom: 28,
    border: "1px solid rgba(255,180,100,0.3)",
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#7a3e10",
    marginBottom: 8,
  },
  tipsList: {
    margin: 0,
    paddingLeft: 20,
    display: "flex",
    flexDirection: "column",
    gap: 4,
    fontSize: 14,
    color: "#5a3010",
    lineHeight: 1.6,
  },
  startBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg, #ff8c42 0%, #ffb347 100%)",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 18px rgba(255,140,66,0.4)",
  },

  // Game
  gameWrap: { display: "flex", flexDirection: "column", gap: 20 },
  gameTopBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.7)",
    borderRadius: 16,
    padding: "12px 20px",
    backdropFilter: "blur(12px)",
  },
  scoreDisplay: { fontSize: 18, fontWeight: 700, color: "#ff8c42" },
  progressPills: { display: "flex", gap: 8 },
  progressPill: {
    width: 32,
    height: 8,
    borderRadius: 4,
    background: "rgba(255,180,100,0.3)",
    transition: "all 0.3s",
  },
  progressPillDone: { background: "linear-gradient(90deg, #60b030, #80d050)" },
  mistakesDisplay: { fontSize: 15, fontWeight: 700, color: "#e05a2b" },

  celebrateMsg: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: 700,
    color: "#20a060",
    background: "rgba(32,160,96,0.12)",
    borderRadius: 12,
    padding: "10px",
    border: "1.5px solid rgba(32,160,96,0.3)",
  },

  columns: {
    display: "grid",
    gridTemplateColumns: "1fr 32px 1fr",
    gap: 0,
    alignItems: "start",
  },
  column: { display: "flex", flexDirection: "column", gap: 10 },
  columnHeader: {
    fontSize: 14,
    fontWeight: 700,
    color: "#7a3e10",
    textAlign: "center",
    padding: "8px",
    background: "rgba(255,180,100,0.2)",
    borderRadius: 10,
    marginBottom: 4,
  },

  card: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 16px",
    borderRadius: 14,
    border: "2px solid rgba(255,200,150,0.4)",
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(8px)",
    cursor: "pointer",
    transition: "all 0.2s",
    boxShadow: "0 2px 10px rgba(255,140,66,0.08)",
    minHeight: 64,
  },
  cardSelected: {
    border: "2px solid #ff8c42",
    background: "rgba(255,140,66,0.12)",
    boxShadow: "0 4px 16px rgba(255,140,66,0.25)",
    transform: "scale(1.02)",
  },
  cardMatched: {
    border: "2px solid #60b030",
    background: "rgba(96,176,48,0.12)",
    cursor: "default",
    opacity: 0.8,
  },
  cardWrong: {
    border: "2px solid #e05a2b",
    background: "rgba(224,90,43,0.1)",
    animation: "shake 0.3s",
  },
  cardIcon: { fontSize: 22, flexShrink: 0 },
  cardText: {
    fontSize: 13,
    fontWeight: 600,
    color: "#2d1a00",
    lineHeight: 1.4,
    flex: 1,
  },
  checkMark: { fontSize: 16, color: "#60b030", flexShrink: 0 },

  middleCol: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    paddingTop: 42,
  },
  connector: {
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  connectorLine: {
    width: 2,
    height: 32,
    background: "rgba(255,180,100,0.3)",
    borderRadius: 2,
    transition: "all 0.3s",
  },
  connectorLineDone: {
    background: "linear-gradient(180deg, #60b030, #80d050)",
    height: 40,
  },

  hintBox: {
    textAlign: "center",
    fontSize: 13,
    color: "#a06030",
    fontWeight: 600,
    padding: "10px",
    background: "rgba(255,200,150,0.15)",
    borderRadius: 10,
  },

  // Result
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 28px",
    boxShadow: "0 6px 24px rgba(255,140,66,0.4)",
  },
  scoreNum: { fontSize: 36, fontWeight: 700, color: "#fff", lineHeight: 1 },
  scoreSub: { fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 600 },
  resultGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    marginBottom: 24,
  },
  resultBox: {
    background: "rgba(255,180,100,0.12)",
    borderRadius: 14,
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
  },
  resultBoxLabel: { fontSize: 12, color: "#a06030", fontWeight: 600 },
  resultBoxVal: { fontSize: 18, fontWeight: 700, color: "#2d1a00" },
  badgeWrap: { marginBottom: 20 },
  badgeCard: {
    background: "linear-gradient(135deg, #fff8e0, #fff0c0)",
    border: "2px solid #f0c030",
    borderRadius: 16,
    padding: "16px 20px",
    textAlign: "center",
  },
  badgeLabel: {
    fontSize: 22,
    fontWeight: 700,
    color: "#7a5000",
    marginBottom: 4,
  },
  badgeDesc: { fontSize: 13, color: "#a07020" },
  noBadge: {
    textAlign: "center",
    fontSize: 14,
    color: "#a06030",
    marginBottom: 20,
    padding: "12px",
    background: "rgba(255,180,100,0.1)",
    borderRadius: 12,
  },
};
