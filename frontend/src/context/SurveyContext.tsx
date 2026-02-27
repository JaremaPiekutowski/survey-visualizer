import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import type { ColumnInfo, VizType } from "@/types/survey";

interface ColumnState extends ColumnInfo {
  viz: VizType;
}

interface SurveyState {
  sessionId: string | null;
  columns: ColumnState[];
  sessionExpired: boolean;
}

type Action =
  | { type: "SET_SESSION"; sessionId: string; columns: ColumnInfo[] }
  | { type: "SET_VIZ"; columnName: string; viz: VizType }
  | { type: "SESSION_EXPIRED" }
  | { type: "RESET" };

const initialState: SurveyState = {
  sessionId: null,
  columns: [],
  sessionExpired: false,
};

function reducer(state: SurveyState, action: Action): SurveyState {
  switch (action.type) {
    case "SET_SESSION":
      return {
        sessionId: action.sessionId,
        columns: action.columns.map((c) => ({
          ...c,
          viz: "frequencies" as VizType,
        })),
        sessionExpired: false,
      };
    case "SET_VIZ":
      return {
        ...state,
        columns: state.columns.map((c) =>
          c.name === action.columnName ? { ...c, viz: action.viz } : c
        ),
      };
    case "SESSION_EXPIRED":
      return { ...initialState, sessionExpired: true };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const SurveyContext = createContext<{
  state: SurveyState;
  dispatch: Dispatch<Action>;
} | null>(null);

export function SurveyProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <SurveyContext.Provider value={{ state, dispatch }}>
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey must be used within SurveyProvider");
  return ctx;
}
