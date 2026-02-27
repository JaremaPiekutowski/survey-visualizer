import { AlertTriangle, X } from "lucide-react";
import { SurveyProvider, useSurvey } from "@/context/SurveyContext";
import { Header } from "@/components/layout/Header";
import { DropZone } from "@/components/upload/DropZone";
import { ColumnGrid } from "@/components/columns/ColumnGrid";

function SessionExpiredBanner() {
  const { state, dispatch } = useSurvey();
  if (!state.sessionExpired) return null;
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <span>
          Session expired — the backend was restarted and the upload was lost.
          Please re-upload your file.
        </span>
      </div>
      <button
        onClick={() => dispatch({ type: "RESET" })}
        aria-label="Dismiss"
        className="shrink-0 rounded p-0.5 hover:bg-destructive/20"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10 space-y-6">
        <SessionExpiredBanner />
        <DropZone />
        <ColumnGrid />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SurveyProvider>
      <AppContent />
    </SurveyProvider>
  );
}
