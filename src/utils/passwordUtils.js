export function evaluatePassword(password) {
  let score = 0;
  const feedback = [];

  if (password.length >= 8) { score += 20; }
  else { feedback.push("En az 8 karakter olmalı"); }

  if (password.length >= 12) { score += 10; }

  if (/[A-Z]/.test(password)) { score += 20; }
  else { feedback.push("Büyük harf ekle (A-Z)"); }

  if (/[a-z]/.test(password)) { score += 20; }
  else { feedback.push("Küçük harf ekle (a-z)"); }

  if (/[0-9]/.test(password)) { score += 15; }
  else { feedback.push("Rakam ekle (0-9)"); }

  if (/[^A-Za-z0-9]/.test(password)) { score += 15; }
  else { feedback.push("Özel karakter ekle (!@#$%...)"); }

  const weak = ["123456", "password", "qwerty", "abc123", "111111", "şifre", "parola"];
  if (weak.some(w => password.toLowerCase().includes(w))) {
    score = Math.max(0, score - 30);
    feedback.push("Tahmin edilmesi kolay bir kalıp içeriyor");
  }

  let label, color;
  if (score < 30) { label = "Çok Zayıf"; color = "#e05a2b"; }
  else if (score < 50) { label = "Zayıf"; color = "#f08030"; }
  else if (score < 70) { label = "Orta"; color = "#f0b030"; }
  else if (score < 90) { label = "Güçlü"; color = "#60b030"; }
  else { label = "Çok Güçlü"; color = "#20a060"; }

  return { score: Math.min(100, score), label, color, feedback };
}

export function getBadge(timeSeconds, score) {
  if (score >= 90 && timeSeconds <= 45) return { id: "gold", label: "🥇 Altın Rozet", desc: "Süper hızlı ve güçlü!" };
  if (score >= 70 && timeSeconds <= 75) return { id: "silver", label: "🥈 Gümüş Rozet", desc: "Harika iş çıkardın!" };
  if (score >= 50) return { id: "bronze", label: "🥉 Bronz Rozet", desc: "İyi bir başlangıç!" };
  return null;
}