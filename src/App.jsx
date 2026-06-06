import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Level1Page from "./pages/Level1Page";
import Level2Page from "./pages/Level2Page";
import Level3Page from "./pages/Level3Page";
import { unlockLevel } from "./utils/storage";

export default function App() {
  const [student, setStudent] = useState(null);
  const [page, setPage] = useState("dashboard");

  const handleLevelComplete = (nextLevel) => {
    if (student) unlockLevel(student.studentNumber, nextLevel);
  };

  if (!student) return <LoginPage onLogin={(data) => setStudent(data)} />;

  if (page === "level1")
    return (
      <Level1Page
        student={student}
        onBack={() => setPage("dashboard")}
        onLevelComplete={handleLevelComplete}
      />
    );
  if (page === "level2")
    return (
      <Level2Page
        student={student}
        onBack={() => setPage("dashboard")}
        onLevelComplete={handleLevelComplete}
      />
    );
  if (page === "level3")
    return (
      <Level3Page
        student={student}
        onBack={() => setPage("dashboard")}
        onLevelComplete={handleLevelComplete}
      />
    );

  return <Dashboard student={student} onNavigate={setPage} />;
}
