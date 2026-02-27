import { useSurvey } from "@/context/SurveyContext";
import { ColumnCard } from "./ColumnCard";

export function ColumnGrid() {
  const { state } = useSurvey();

  if (!state.sessionId || state.columns.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {state.columns.map((col) => (
        <ColumnCard key={col.name} column={col} />
      ))}
    </div>
  );
}
