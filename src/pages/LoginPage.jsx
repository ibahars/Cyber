import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    studentNumber: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "Ad gereklidir";
    if (!form.lastName.trim()) newErrors.lastName = "Soyad gereklidir";
    if (!form.studentNumber.trim())
      newErrors.studentNumber = "Numara gereklidir";
    else if (!/^\d+$/.test(form.studentNumber.trim()))
      newErrors.studentNumber = "Numara yalnızca rakam içermelidir";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(form);
    }, 800);
  };

  return (
    <div style={styles.root}>
      <div style={{ ...styles.blob, ...styles.blob1 }} />
      <div style={{ ...styles.blob, ...styles.blob2 }} />

      <div style={styles.card}>
        <div style={styles.iconWrap}>
          <svg
            width="32"
            height="32"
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

        <h1 style={styles.title}>Öğrenci Girişi</h1>
        <p style={styles.subtitle}>Devam etmek için bilgilerinizi giriniz</p>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="firstName">
              Ad
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="Adınız"
              value={form.firstName}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.firstName ? styles.inputError : {}),
              }}
            />
            {errors.firstName && (
              <span style={styles.error}>{errors.firstName}</span>
            )}
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="lastName">
              Soyad
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Soyadınız"
              value={form.lastName}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.lastName ? styles.inputError : {}),
              }}
            />
            {errors.lastName && (
              <span style={styles.error}>{errors.lastName}</span>
            )}
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="studentNumber">
              Öğrenci Numarası
            </label>
            <input
              id="studentNumber"
              name="studentNumber"
              type="text"
              placeholder="Numaranız"
              value={form.studentNumber}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.studentNumber ? styles.inputError : {}),
              }}
            />
            {errors.studentNumber && (
              <span style={styles.error}>{errors.studentNumber}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.button,
              ...(isLoading ? styles.buttonLoading : {}),
            }}
          >
            {isLoading ? "Yükleniyor…" : "Giriş Yap →"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #fff4ed 0%, #ffe8d6 50%, #ffd6b8 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    position: "relative",
    overflow: "hidden",
  },
  blob: {
    position: "absolute",
    borderRadius: "50%",
    filter: "blur(60px)",
    opacity: 0.35,
    pointerEvents: "none",
  },
  blob1: {
    width: 420,
    height: 420,
    background: "#ffb347",
    top: -120,
    left: -120,
  },
  blob2: {
    width: 320,
    height: 320,
    background: "#ff8c42",
    bottom: -80,
    right: -80,
  },
  card: {
    background: "rgba(255, 255, 255, 0.75)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: 24,
    padding: "48px 44px 44px",
    width: "100%",
    maxWidth: 420,
    boxShadow:
      "0 8px 40px rgba(255, 140, 66, 0.18), 0 2px 8px rgba(0,0,0,0.06)",
    border: "1px solid rgba(255,255,255,0.6)",
    position: "relative",
    zIndex: 1,
    textAlign: "center",
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 16,
    background: "linear-gradient(135deg, #ff8c42, #ffb347)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    boxShadow: "0 4px 16px rgba(255, 140, 66, 0.4)",
  },
  title: {
    margin: "0 0 8px",
    fontSize: 26,
    fontWeight: 700,
    color: "#2d1a00",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    margin: "0 0 32px",
    fontSize: 14,
    color: "#a06030",
    lineHeight: 1.5,
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    textAlign: "left",
  },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 6 },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: "#7a3e10",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    letterSpacing: "0.3px",
  },
  input: {
    padding: "12px 16px",
    borderRadius: 12,
    border: "1.5px solid #f0c9a0",
    background: "rgba(255,255,255,0.85)",
    fontSize: 15,
    color: "#2d1a00",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  inputError: { borderColor: "#e05a2b", background: "#fff6f3" },
  error: {
    fontSize: 12,
    color: "#e05a2b",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    marginTop: 2,
  },
  button: {
    marginTop: 8,
    padding: "14px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg, #ff8c42 0%, #ffb347 100%)",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    letterSpacing: "0.3px",
    cursor: "pointer",
    boxShadow: "0 4px 18px rgba(255, 140, 66, 0.45)",
    transition: "opacity 0.2s, transform 0.15s",
  },
  buttonLoading: { opacity: 0.7, cursor: "not-allowed" },
};
