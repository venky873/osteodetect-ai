import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import Navbar from "./components/Navbar";
import AssessmentPage from "./pages/AssessmentPage";
import ChatbotPage from "./pages/ChatbotPage";
import type { ScanContext } from "./pages/ChatbotPage";
import EducationPage from "./pages/EducationPage";
import HomePage from "./pages/HomePage";
import ResultsPage from "./pages/ResultsPage";
import ScanPage from "./pages/ScanPage";
import type { PatientRecord } from "./types";

export type Page =
  | "home"
  | "assessment"
  | "results"
  | "chatbot"
  | "education"
  | "scan";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [assessmentResult, setAssessmentResult] =
    useState<PatientRecord | null>(null);
  const [scanContext, setScanContext] = useState<ScanContext | null>(null);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAssessmentComplete = (record: PatientRecord) => {
    setAssessmentResult(record);
    navigate("results");
  };

  const handleNewAssessment = () => {
    setAssessmentResult(null);
    navigate("assessment");
  };

  const handleNavigateToChatbot = (ctx: ScanContext) => {
    setScanContext(ctx);
    navigate("chatbot");
  };

  return (
    <div className="min-h-screen bg-background font-body dark">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main>
        {currentPage === "home" && <HomePage onNavigate={navigate} />}
        {currentPage === "assessment" && (
          <AssessmentPage
            onComplete={handleAssessmentComplete}
            onNavigate={navigate}
          />
        )}
        {currentPage === "results" && assessmentResult && (
          <ResultsPage
            record={assessmentResult}
            onNewAssessment={handleNewAssessment}
            onNavigate={navigate}
          />
        )}
        {currentPage === "results" && !assessmentResult && (
          <HomePage onNavigate={navigate} />
        )}
        {currentPage === "chatbot" && (
          <ChatbotPage scanContext={scanContext} onNavigate={navigate} />
        )}
        {currentPage === "education" && <EducationPage onNavigate={navigate} />}
        {currentPage === "scan" && (
          <ScanPage
            onNavigate={navigate}
            onNavigateToChatbot={handleNavigateToChatbot}
          />
        )}
      </main>
      <Toaster position="top-right" richColors />
    </div>
  );
}
