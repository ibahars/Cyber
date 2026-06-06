import { useState, useEffect, useRef } from "react";
import { addResult } from "../utils/storage";

const SCENARIOS = [
  {
    id: 1,
    situation:
      "Arkadaşın senden Instagram şifreni istiyor, 'Sana bir sürpriz hazırlıyorum' diyor.",
    safe: false,
    explanation:
      "Şifreni asla kimseyle paylaşma! Arkadaşın bile olsa hesabın ele geçirilebilir. Sürpriz için başka bir yol bulunabilir.",
    category: "Şifre Güvenliği",
  },
  {
    id: 2,
    situation:
      "Bir uygulama yüklerken 'Konum bilgine erişmek istiyor' uyarısı çıktı. Uygulama bir fener uygulaması.",
    safe: false,
    explanation:
      "Fener uygulamasının konumuna ihtiyacı yok! Gereksiz izinler kişisel verilerini tehlikeye atar. 'İzin Verme' seçeneğini seç.",
    category: "Uygulama İzinleri",
  },
  {
    id: 3,
    situation:
      "Sosyal medya hesabını 'Yalnızca Arkadaşlar' gizlilik ayarına aldın.",
    safe: true,
    explanation:
      "Harika! Gizlilik ayarlarını düzenlemek seni tanımadığın kişilerden korur. Bu doğru bir adım!",
    category: "Gizlilik Ayarları",
  },
  {
    id: 4,
    situation:
      "Bir web sitesi 'Çerezleri kabul et' diyor. Siteyi okumak için 'Tümünü Kabul Et'e bastın.",
    safe: false,
    explanation:
      "Tüm çerezleri kabul etmek, izlenmene neden olabilir. 'Yalnızca Gerekli Çerezler' seçeneğini tercih et.",
    category: "Çerez Güvenliği",
  },
  {
    id: 5,
    situation:
      "Okul ödevini paylaşmak için bulut depolama kullandın ve linki yalnızca öğretmeninle paylaştın.",
    safe: true,
    explanation:
      "Doğru! Dosyayı herkese açık yapmak yerine yalnızca ilgili kişiyle paylaşmak gizliliğini korur.",
    category: "Dosya Paylaşımı",
  },
  {
    id: 6,
    situation:
      "Bir oyun sana 'Ücretsiz elmas kazan! Hesabına giriş yap' diyen bir mesaj gönderdi.",
    safe: false,
    explanation:
      "Bu bir oltalama (phishing) girişimi! Sahte linklerle hesap bilgilerini çalmaya çalışıyorlar. Asla tıklama!",
    category: "Oltalama Saldırısı",
  },
  {
    id: 7,
    situation:
      "Profil fotoğrafını herkese açık değil, yalnızca arkadaşlarına görünür yaptın.",
    safe: true,
    explanation:
      "Süper! Profil fotoğrafını herkese açık yapmak tanımadığın kişilerin seni takip etmesine yol açabilir.",
    category: "Gizlilik Ayarları",
  },
  {
    id: 8,
    situation:
      "Ücretsiz WiFi'ye bağlandıktan sonra online bankacılık uygulamasını açtın.",
    safe: false,
    explanation:
      "Herkese açık WiFi ağları güvensizdir! Kişisel veya finansal işlemler için mobil veri kullan.",
    category: "Ağ Güvenliği",
  },
];

const TOTAL_TIME = 120; // 2 dakika
const POINTS_PER_CORRECT = 20;

export default function Level2Page({ student, onBack, onLevelComplete }) {
  const [phase, setPhase] = useState("intro"); // intro | game | result
  const [deck, setDeck] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [feedback, setFeedback] = useState(null); // null | {correct, explanation, category}
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [elapsed, setElapsed] = useState(0);
  const [cardAnim, setCardAnim] = useState("idle"); // idle | swipe-left | swipe-right | enter
  const [finalResult, setFinalResult] = useState(null);
  const intervalRef = useRef(null);

  // Kartları karıştır
  const shuffleDeck = () => {
    const shuffled = [...SCENARIOS].sort(() => Math.random() - 0.5).slice(0, 6);
    setDeck(shuffled);
  };

  useEffect(() => {
    shuffleDeck();
  }, []);

  // Timer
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

  const startGame = () => {
    setPhase("game");
    setCardAnim("enter");
    setTimeout(() => setCardAnim("idle"), 400);
  };

  const handleAnswer = (isSafe) => {
    if (feedback) return;
    const card = deck[currentIndex];
    const correct = card.safe === isSafe;
    const newScore = correct ? score + POINTS_PER_CORRECT : score;
    const newStreak = correct ? streak + 1 : 0;
    const newMaxStreak = Math.max(maxStreak, newStreak);

    setScore(newScore);
    setStreak(newStreak);
    setMaxStreak(newMaxStreak);
    setAnswers((prev) => [...prev, { correct, cardId: card.id }]);
    setFeedback({
      correct,
      explanation: card.explanation,
      category: card.category,
    });
  };

  const nextCard = () => {
    const isLast = currentIndex + 1 >= deck.length;
    setCardAnim("swipe-left");
    setTimeout(() => {
      setFeedback(null);
      if (isLast) {
        finishGame(false);
      } else {
        setCurrentIndex((i) => i + 1);
        setCardAnim("enter");
        setTimeout(() => setCardAnim("idle"), 400);
      }
    }, 350);
  };

  const finishGame = (timeout) => {
    clearInterval(intervalRef.current);
    const bonusStreak = maxStreak >= 4 ? 20 : maxStreak >= 2 ? 10 : 0;
    const totalScore = score + bonusStreak;
    const badge = getBadge(
      elapsed,
      answers.filter((a) => a.correct).length,
      deck.length,
    );
    const player = addResult(student.studentNumber, 2, totalScore, badge?.id);
    if (!timeout && totalScore > 0) onLevelComplete(3);
    setFinalResult({
      totalScore,
      badge,
      player,
      bonusStreak,
      timeout,
      correctCount: answers.filter((a) => a.correct).length,
    });
    setPhase("result");
  };

  const getBadge = (time, correct, total) => {
    const ratio = correct / total;
    if (ratio === 1 && time <= 60)
      return {
        id: "gold2",
        label: "🥇 Dedektif Rozeti",
        desc: "Tüm senaryoları doğru çözdün!",
      };
    if (ratio >= 0.7)
      return {
        id: "silver2",
        label: "🥈 Gizlilik Uzmanı",
        desc: "Harika bir performans!",
      };
    if (ratio >= 0.5)
      return {
        id: "bronze2",
        label: "🥉 Güvenlik Çırağı",
        desc: "İyi bir başlangıç!",
      };
    return null;
  };

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const card = deck[currentIndex];
  const progress = deck.length > 0 ? (currentIndex / deck.length) * 100 : 0;

  return (
    <div style={styles.root}>
      <div style={{ ...styles.blob, ...styles.blob1 }} />
      <div style={{ ...styles.blob, ...styles.blob2 }} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <button style={styles.backBtn} onClick={onBack}>
            ← Geri Dön
          </button>
          <div style={styles.levelBadge}>⚡ Level 2 — Gizlilik Dedektifi</div>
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
          <div style={styles.card}>
            <div style={styles.introIcon}>🕵️</div>
            <h2 style={styles.cardTitle}>Gizlilik Dedektifi</h2>
            <p style={styles.cardDesc}>
              Ekrana dijital gizlilik senaryoları gelecek. Her senaryo için
              <strong> "🟢 GÜVENLİ"</strong> mi yoksa{" "}
              <strong>"🔴 TEHLİKELİ"</strong> mi olduğuna karar ver!
            </p>
            <div style={styles.infoGrid}>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>🃏</span>
                <span style={styles.infoLabel}>6 Kart</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>⏱</span>
                <span style={styles.infoLabel}>2 Dakika</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>🔥</span>
                <span style={styles.infoLabel}>Seri Bonusu</span>
              </div>
            </div>
            <div style={styles.tipsBox}>
              <div style={styles.tipsTitle}>💡 Nasıl Oynanır?</div>
              <ul style={styles.tipsList}>
                <li>Her senaryo kartını dikkatlice oku</li>
                <li>GÜVENLİ veya TEHLİKELİ butonuna bas</li>
                <li>Her doğru cevap +20 puan kazandırır</li>
                <li>Arka arkaya doğru cevaplar bonus puan verir!</li>
              </ul>
            </div>
            <button style={styles.startBtn} onClick={startGame}>
              Oyunu Başlat 🚀
            </button>
          </div>
        )}

        {/* GAME */}
        {phase === "game" && card && (
          <div style={styles.gameWrap}>
            {/* Üst bilgi */}
            <div style={styles.gameTop}>
              <div style={styles.scoreDisplay}>⭐ {score} Puan</div>
              {streak >= 2 && (
                <div style={styles.streakBadge}>🔥 {streak} Seri!</div>
              )}
              <div style={styles.cardCounter}>
                {currentIndex + 1} / {deck.length}
              </div>
            </div>

            {/* Progress */}
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${progress}%` }} />
            </div>

            {/* Kart */}
            <div
              style={{
                ...styles.scenarioCard,
                ...(cardAnim === "enter" ? styles.cardEnter : {}),
                ...(cardAnim === "swipe-left" ? styles.cardSwipeLeft : {}),
              }}
            >
              <div style={styles.categoryTag}>{card.category}</div>
              <div style={styles.scenarioIcon}>🎯</div>
              <p style={styles.scenarioText}>{card.situation}</p>

              {/* Butonlar */}
              {!feedback && (
                <div style={styles.btnRow}>
                  <button
                    style={styles.safeBtn}
                    onClick={() => handleAnswer(true)}
                  >
                    🟢 GÜVENLİ
                  </button>
                  <button
                    style={styles.dangerBtn}
                    onClick={() => handleAnswer(false)}
                  >
                    🔴 TEHLİKELİ
                  </button>
                </div>
              )}

              {/* Geri bildirim */}
              {feedback && (
                <div
                  style={{
                    ...styles.feedbackBox,
                    ...(feedback.correct
                      ? styles.feedbackCorrect
                      : styles.feedbackWrong),
                  }}
                >
                  <div style={styles.feedbackHeader}>
                    {feedback.correct ? "✅ Doğru! +20 Puan" : "❌ Yanlış!"}
                  </div>
                  <p style={styles.feedbackText}>{feedback.explanation}</p>
                  <button style={styles.nextBtn} onClick={nextCard}>
                    {currentIndex + 1 >= deck.length
                      ? "Sonuçları Gör →"
                      : "Sonraki Kart →"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase === "result" && finalResult && (
          <div style={styles.card}>
            <div style={styles.introIcon}>
              {finalResult.timeout
                ? "⏰"
                : finalResult.badge
                  ? finalResult.badge.label.split(" ")[0]
                  : "🎮"}
            </div>
            <h2 style={styles.cardTitle}>
              {finalResult.timeout ? "Süre Doldu!" : "Görev Tamamlandı!"}
            </h2>

            <div style={styles.scoreCircle}>
              <span style={styles.scoreNum}>{finalResult.totalScore}</span>
              <span style={styles.scoreSub}>puan</span>
            </div>

            <div style={styles.resultGrid}>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Doğru Cevap</span>
                <span style={styles.resultBoxVal}>
                  {finalResult.correctCount} / {deck.length}
                </span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Seri Bonusu</span>
                <span style={styles.resultBoxVal}>
                  +{finalResult.bonusStreak}
                </span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Geçen Süre</span>
                <span style={styles.resultBoxVal}>{formatTime(elapsed)}</span>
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
    maxWidth: 800,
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
    maxWidth: 680,
    margin: "0 auto",
    padding: "40px 24px 60px",
  },

  // Intro & Result kart
  card: {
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
    marginTop: 4,
  },

  // Game
  gameWrap: { display: "flex", flexDirection: "column", gap: 16 },
  gameTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  scoreDisplay: { fontSize: 18, fontWeight: 700, color: "#ff8c42" },
  streakBadge: {
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    fontSize: 13,
    fontWeight: 700,
    padding: "6px 14px",
    borderRadius: 20,
    boxShadow: "0 2px 8px rgba(255,140,66,0.4)",
  },
  cardCounter: { fontSize: 14, fontWeight: 600, color: "#a06030" },
  progressBar: {
    height: 6,
    background: "rgba(255,180,100,0.2)",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #ff8c42, #ffb347)",
    borderRadius: 6,
    transition: "width 0.4s",
  },

  scenarioCard: {
    background: "rgba(255,255,255,0.82)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: 24,
    padding: "32px",
    boxShadow: "0 8px 40px rgba(255,140,66,0.15)",
    border: "1px solid rgba(255,255,255,0.6)",
    transition: "transform 0.35s, opacity 0.35s",
  },
  cardEnter: { animation: "none", transform: "translateX(0)", opacity: 1 },
  cardSwipeLeft: { transform: "translateX(-60px)", opacity: 0 },

  categoryTag: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: 20,
    background: "rgba(255,180,100,0.2)",
    color: "#a06030",
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 16,
  },
  scenarioIcon: { fontSize: 40, textAlign: "center", marginBottom: 16 },
  scenarioText: {
    fontSize: 17,
    color: "#2d1a00",
    lineHeight: 1.6,
    margin: "0 0 28px",
    fontWeight: 500,
    textAlign: "center",
  },

  btnRow: { display: "flex", gap: 12 },
  safeBtn: {
    flex: 1,
    padding: "16px",
    borderRadius: 14,
    border: "2px solid #60b030",
    background: "rgba(96,176,48,0.1)",
    color: "#2a6010",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.15s",
  },
  dangerBtn: {
    flex: 1,
    padding: "16px",
    borderRadius: 14,
    border: "2px solid #e05a2b",
    background: "rgba(224,90,43,0.08)",
    color: "#8a2010",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.15s",
  },

  feedbackBox: { borderRadius: 16, padding: "20px", marginTop: 4 },
  feedbackCorrect: {
    background: "rgba(96,176,48,0.12)",
    border: "1.5px solid rgba(96,176,48,0.4)",
  },
  feedbackWrong: {
    background: "rgba(224,90,43,0.1)",
    border: "1.5px solid rgba(224,90,43,0.3)",
  },
  feedbackHeader: {
    fontSize: 16,
    fontWeight: 700,
    color: "#2d1a00",
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: "#5a3010",
    lineHeight: 1.6,
    margin: "0 0 16px",
  },
  nextBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 3px 12px rgba(255,140,66,0.35)",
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
