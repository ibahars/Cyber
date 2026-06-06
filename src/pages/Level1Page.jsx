import { useState, useEffect, useRef } from "react";
import { evaluatePassword, getBadge } from "../utils/passwordUtils";
import { addResult } from "../utils/storage";

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Hangisi güçlü bir şifre örneğidir?",
    options: ["12345678", "adisoyadi", "Tr@fik!2024", "qwerty123"],
    correct: 2,
    explanation:
      "Büyük/küçük harf, rakam ve özel karakter içeren şifreler güçlüdür.",
  },
  {
    id: 2,
    question: "Şifrenizi kim ile paylaşabilirsiniz?",
    options: [
      "En iyi arkadaşınız",
      "Öğretmeniniz",
      "Hiç kimse",
      "Aile üyeleriniz",
    ],
    correct: 2,
    explanation:
      "Şifrenizi asla kimseyle paylaşmamalısınız, bu güvenliğinizi tehlikeye atar.",
  },
  {
    id: 3,
    question: "Aşağıdakilerden hangisi şifre için YANLIŞ bir uygulamadır?",
    options: [
      "Her hesap için farklı şifre kullanmak",
      "Tüm hesaplarda aynı şifreyi kullanmak",
      "Şifreyi düzenli değiştirmek",
      "Özel karakter kullanmak",
    ],
    correct: 1,
    explanation:
      "Aynı şifreyi birden fazla hesapta kullanmak, bir hesabın ele geçirilmesinde tüm hesapları riske atar.",
  },
  {
    id: 4,
    question: "Güçlü bir şifre en az kaç karakter olmalıdır?",
    options: ["4", "6", "8", "12"],
    correct: 2,
    explanation:
      "Güvenli kabul edilen minimum şifre uzunluğu 8 karakterdir, 12+ daha iyidir.",
  },
  {
    id: 5,
    question: "Hangisi şifrenizde KULLANMAMALISINIZ?",
    options: [
      "Özel karakterler",
      "Doğum tarihiniz",
      "Büyük harfler",
      "Rakamlar",
    ],
    correct: 1,
    explanation:
      "Doğum tarihi, isim gibi kişisel bilgiler kolayca tahmin edilebilir.",
  },
];

const PHASES = ["intro", "quiz", "password", "result"];

export default function Level1Page({ student, onBack, onLevelComplete }) {
  const [phase, setPhase] = useState("intro");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [password, setPassword] = useState("");
  const [pwResult, setPwResult] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90);
  const [elapsed, setElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [finalResult, setFinalResult] = useState(null);
  const intervalRef = useRef(null);

  // Timer
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
        setElapsed((e) => e + 1);
      }, 1000);
    } else if (timeLeft === 0) {
      finishGame(true);
    }
    return () => clearInterval(intervalRef.current);
  }, [timerActive, timeLeft]);

  const startGame = () => {
    setPhase("quiz");
    setTimerActive(true);
  };

  const handleOptionSelect = (idx) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    const correct = QUIZ_QUESTIONS[quizIndex].correct === idx;
    if (correct) setQuizScore((s) => s + 20);
    setQuizAnswers((prev) => [...prev, { correct }]);
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setPhase("password");
    } else {
      setQuizIndex((i) => i + 1);
    }
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPwResult(evaluatePassword(val));
  };

  const handlePasswordSubmit = () => {
    if (!password || submitted) return;
    setSubmitted(true);
    finishGame(false);
  };

  const finishGame = (timeout) => {
    setTimerActive(false);
    clearInterval(intervalRef.current);

    const pw = evaluatePassword(password);
    const pwScore = timeout ? 0 : Math.round(pw.score * 0.4);
    const totalScore = quizScore + pwScore;
    const badge = getBadge(elapsed, pw.score);
    const player = addResult(student.studentNumber, 1, totalScore, badge?.id);

    if (!timeout && totalScore > 0) {
      onLevelComplete(2);
    }

    setFinalResult({ totalScore, badge, player, pw, timeout });
    setPhase("result");
  };
  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const q = QUIZ_QUESTIONS[quizIndex];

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
          <div style={styles.levelBadge}>🌱 Level 1 — Güçlü Şifre</div>
          {timerActive && (
            <div
              style={{
                ...styles.timer,
                ...(timeLeft < 30 ? styles.timerDanger : {}),
              }}
            >
              ⏱ {formatTime(timeLeft)}
            </div>
          )}
          {!timerActive && phase !== "intro" && (
            <div style={styles.timer}>⏱ {formatTime(timeLeft)}</div>
          )}
        </div>
      </header>

      <main style={styles.main}>
        {/* INTRO */}
        {phase === "intro" && (
          <div style={styles.card}>
            <div style={styles.introIcon}>🔐</div>
            <h2 style={styles.cardTitle}>Güçlü Şifre Ustası</h2>
            <p style={styles.cardDesc}>
              Bu seviyede güçlü şifre oluşturmayı öğreneceksin! Önce 5 soruluk
              bir quiz, ardından kendi güçlü şifreni oluşturacaksın.
            </p>
            <div style={styles.infoGrid}>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>❓</span>
                <span style={styles.infoLabel}>5 Soru</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>⏱</span>
                <span style={styles.infoLabel}>3 Dakika</span>
              </div>
              <div style={styles.infoBox}>
                <span style={styles.infoIcon}>🏆</span>
                <span style={styles.infoLabel}>Max 100 Puan</span>
              </div>
            </div>
            <div style={styles.tipsBox}>
              <div style={styles.tipsTitle}>💡 İpuçları</div>
              <ul style={styles.tipsList}>
                <li>Büyük ve küçük harf kullan</li>
                <li>Rakam ve özel karakter ekle (!@#$)</li>
                <li>En az 8 karakter olsun</li>
                <li>Kişisel bilgileri kullanma</li>
              </ul>
            </div>
            <button style={styles.startBtn} onClick={startGame}>
              Oyunu Başlat 🚀
            </button>
          </div>
        )}

        {/* QUIZ */}
        {phase === "quiz" && (
          <div style={styles.card}>
            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${(quizIndex / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
            <div style={styles.quizMeta}>
              <span style={styles.quizCount}>
                Soru {quizIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span style={styles.quizPoints}>Puan: {quizScore}</span>
            </div>
            <h3 style={styles.questionText}>{q.question}</h3>
            <div style={styles.optionList}>
              {q.options.map((opt, idx) => {
                let optStyle = { ...styles.option };
                if (showExplanation) {
                  if (idx === q.correct)
                    optStyle = { ...optStyle, ...styles.optionCorrect };
                  else if (idx === selectedOption)
                    optStyle = { ...optStyle, ...styles.optionWrong };
                } else if (idx === selectedOption) {
                  optStyle = { ...optStyle, ...styles.optionSelected };
                }
                return (
                  <button
                    key={idx}
                    style={optStyle}
                    onClick={() => handleOptionSelect(idx)}
                  >
                    <span style={styles.optionLetter}>
                      {["A", "B", "C", "D"][idx]}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {showExplanation && (
              <div style={styles.explanation}>
                <span style={styles.explanationIcon}>
                  {selectedOption === q.correct ? "✅" : "❌"}
                </span>
                {q.explanation}
              </div>
            )}
            {showExplanation && (
              <button style={styles.nextBtn} onClick={nextQuestion}>
                {quizIndex + 1 >= QUIZ_QUESTIONS.length
                  ? "Şifre Oluşturmaya Geç →"
                  : "Sonraki Soru →"}
              </button>
            )}
          </div>
        )}

        {/* PASSWORD */}
        {phase === "password" && (
          <div style={styles.card}>
            <div style={styles.introIcon}>🛡️</div>
            <h2 style={styles.cardTitle}>Kendi Şifreni Oluştur</h2>
            <p style={styles.cardDesc}>
              Öğrendiklerini uygula! Aşağıya güçlü bir şifre yaz. Şifren ne
              kadar güçlü olursa o kadar çok puan kazanırsın.
            </p>
            <div style={styles.pwWrap}>
              <input
                type="text"
                placeholder="Şifreni buraya yaz..."
                value={password}
                onChange={handlePasswordChange}
                style={styles.pwInput}
                disabled={submitted}
              />
              {pwResult && (
                <>
                  <div style={styles.strengthBar}>
                    <div
                      style={{
                        ...styles.strengthFill,
                        width: `${pwResult.score}%`,
                        background: pwResult.color,
                      }}
                    />
                  </div>
                  <div
                    style={{ ...styles.strengthLabel, color: pwResult.color }}
                  >
                    {pwResult.label} — {pwResult.score} puan
                  </div>
                  {pwResult.feedback.length > 0 && (
                    <ul style={styles.feedbackList}>
                      {pwResult.feedback.map((f, i) => (
                        <li key={i} style={styles.feedbackItem}>
                          ⚠️ {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  {pwResult.feedback.length === 0 && (
                    <div style={styles.feedbackGood}>🎉 Mükemmel şifre!</div>
                  )}
                </>
              )}
            </div>
            <button
              style={{
                ...styles.startBtn,
                ...(!password || submitted ? styles.btnDisabled : {}),
              }}
              onClick={handlePasswordSubmit}
              disabled={!password || submitted}
            >
              Şifremi Gönder ✓
            </button>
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
              {finalResult.timeout ? "Süre Doldu!" : "Seviye Tamamlandı!"}
            </h2>

            <div style={styles.scoreCircle}>
              <span style={styles.scoreNum}>{finalResult.totalScore}</span>
              <span style={styles.scoreSub}>puan</span>
            </div>

            <div style={styles.resultGrid}>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Quiz Puanı</span>
                <span style={styles.resultBoxVal}>{quizScore} / 100</span>
              </div>
              <div style={styles.resultBox}>
                <span style={styles.resultBoxLabel}>Şifre Puanı</span>
                <span style={styles.resultBoxVal}>
                  {finalResult.pw ? Math.round(finalResult.pw.score * 0.4) : 0}{" "}
                  / 40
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

            {finalResult.badge && (
              <div style={styles.badgeWrap}>
                <div style={styles.badgeCard}>
                  <div style={styles.badgeLabel}>{finalResult.badge.label}</div>
                  <div style={styles.badgeDesc}>{finalResult.badge.desc}</div>
                </div>
              </div>
            )}

            {!finalResult.badge && (
              <div style={styles.noBadge}>
                Bu sefer rozet kazanamadın. Tekrar dene! 💪
              </div>
            )}

            <div style={styles.allBadges}>
              <div style={styles.allBadgesTitle}>Tüm Rozetlerin</div>
              <div style={styles.badgeList}>
                {["🥇 Altın", "🥈 Gümüş", "🥉 Bronz"].map((b, i) => {
                  const ids = ["gold", "silver", "bronze"];
                  const has = finalResult.player.badges.includes(ids[i]);
                  return (
                    <div
                      key={i}
                      style={{ ...styles.badgePill, opacity: has ? 1 : 0.3 }}
                    >
                      {b}
                    </div>
                  );
                })}
              </div>
            </div>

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
  levelBadge: {
    fontSize: 15,
    fontWeight: 700,
    color: "#2d1a00",
  },
  timer: {
    fontSize: 15,
    fontWeight: 700,
    color: "#ff8c42",
    background: "rgba(255,140,66,0.1)",
    padding: "6px 14px",
    borderRadius: 10,
  },
  timerDanger: {
    color: "#e05a2b",
    background: "rgba(224,90,43,0.15)",
    animation: "pulse 1s infinite",
  },
  main: {
    position: "relative",
    zIndex: 1,
    maxWidth: 680,
    margin: "0 auto",
    padding: "40px 24px 60px",
  },
  card: {
    background: "rgba(255,255,255,0.78)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: 24,
    padding: "40px 40px",
    boxShadow: "0 8px 40px rgba(255,140,66,0.15)",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  introIcon: {
    fontSize: 56,
    textAlign: "center",
    marginBottom: 16,
  },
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
  btnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  progressBar: {
    height: 6,
    background: "rgba(255,180,100,0.2)",
    borderRadius: 6,
    marginBottom: 20,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #ff8c42, #ffb347)",
    borderRadius: 6,
    transition: "width 0.4s",
  },
  quizMeta: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  quizCount: { fontSize: 13, color: "#a06030", fontWeight: 600 },
  quizPoints: { fontSize: 13, color: "#ff8c42", fontWeight: 700 },
  questionText: {
    fontSize: 18,
    fontWeight: 700,
    color: "#2d1a00",
    margin: "0 0 20px",
    lineHeight: 1.4,
  },
  optionList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginBottom: 16,
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "13px 16px",
    borderRadius: 12,
    border: "1.5px solid #f0c9a0",
    background: "rgba(255,255,255,0.8)",
    fontSize: 14,
    color: "#2d1a00",
    cursor: "pointer",
    textAlign: "left",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    transition: "all 0.15s",
    fontWeight: 500,
  },
  optionSelected: {
    borderColor: "#ff8c42",
    background: "rgba(255,140,66,0.1)",
  },
  optionCorrect: {
    borderColor: "#60b030",
    background: "rgba(96,176,48,0.12)",
    color: "#2a6010",
  },
  optionWrong: {
    borderColor: "#e05a2b",
    background: "rgba(224,90,43,0.1)",
    color: "#8a2010",
  },
  optionLetter: {
    width: 26,
    height: 26,
    borderRadius: 8,
    background: "rgba(255,180,100,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "#a06030",
    flexShrink: 0,
  },
  explanation: {
    background: "rgba(255,200,150,0.2)",
    border: "1px solid rgba(255,180,100,0.3)",
    borderRadius: 12,
    padding: "12px 16px",
    fontSize: 13,
    color: "#5a3010",
    lineHeight: 1.5,
    marginBottom: 16,
    display: "flex",
    gap: 8,
    alignItems: "flex-start",
  },
  explanationIcon: { fontSize: 16, flexShrink: 0 },
  nextBtn: {
    width: "100%",
    padding: "13px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 3px 12px rgba(255,140,66,0.35)",
  },
  pwWrap: {
    marginBottom: 24,
  },
  pwInput: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: "1.5px solid #f0c9a0",
    background: "rgba(255,255,255,0.85)",
    fontSize: 16,
    color: "#2d1a00",
    fontFamily: "monospace",
    outline: "none",
    marginBottom: 12,
    boxSizing: "border-box",
    letterSpacing: 2,
  },
  strengthBar: {
    height: 8,
    background: "rgba(255,180,100,0.2)",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 8,
  },
  strengthFill: {
    height: "100%",
    borderRadius: 8,
    transition: "width 0.4s, background 0.4s",
  },
  strengthLabel: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 10,
  },
  feedbackList: {
    margin: 0,
    paddingLeft: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  feedbackItem: {
    fontSize: 13,
    color: "#a06030",
    background: "rgba(255,180,100,0.15)",
    borderRadius: 8,
    padding: "6px 10px",
  },
  feedbackGood: {
    fontSize: 14,
    color: "#20a060",
    fontWeight: 600,
    background: "rgba(32,160,96,0.1)",
    borderRadius: 8,
    padding: "8px 12px",
  },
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
  scoreNum: {
    fontSize: 36,
    fontWeight: 700,
    color: "#fff",
    lineHeight: 1,
  },
  scoreSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    fontWeight: 600,
  },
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
  allBadges: { marginBottom: 24 },
  allBadgesTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: "#7a3e10",
    marginBottom: 10,
    textAlign: "center",
  },
  badgeList: { display: "flex", justifyContent: "center", gap: 10 },
  badgePill: {
    background: "rgba(255,180,100,0.2)",
    borderRadius: 20,
    padding: "8px 16px",
    fontSize: 14,
    fontWeight: 600,
    color: "#7a3e10",
  },
};
