import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSurvey } from "@/context/SurveyContext";
import { fetchFrequencies, fetchDistribution, SessionExpiredError } from "@/api/surveyApi";
import { FrequencyChart } from "@/components/visualizations/FrequencyChart";
import { FrequencyTable } from "@/components/visualizations/FrequencyTable";
import { DistributionTable } from "@/components/visualizations/DistributionTable";
import { VizSelector } from "./VizSelector";
import type {
  ColumnInfo,
  DistributionResponse,
  FrequencyResponse,
  VizType,
} from "@/types/survey";

interface ColumnCardProps {
  column: ColumnInfo & { viz: VizType };
}

export function ColumnCard({ column }: ColumnCardProps) {
  const { state, dispatch } = useSurvey();
  const [freqData, setFreqData] = useState<FrequencyResponse | null>(null);
  const [distData, setDistData] = useState<DistributionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionId = state.sessionId!;

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    const fetch =
      column.viz === "frequencies"
        ? fetchFrequencies(sessionId, column.name).then((data) => {
            if (!cancelled) setFreqData(data);
          })
        : fetchDistribution(sessionId, column.name).then((data) => {
            if (!cancelled) setDistData(data);
          });

    fetch
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof SessionExpiredError) {
          dispatch({ type: "SESSION_EXPIRED" });
        } else {
          setError(err instanceof Error ? err.message : "Error loading data");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId, column.name, column.viz]);

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle className="break-all text-sm">{column.name}</CardTitle>
          <Badge
            variant={column.type === "numeric" ? "default" : "secondary"}
            className="shrink-0"
          >
            {column.type}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {column.null_count > 0
            ? `${column.null_count} / ${column.total_count} missing`
            : `${column.total_count} rows, no missing`}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <VizSelector
          columnType={column.type}
          value={column.viz}
          onChange={(viz) =>
            dispatch({ type: "SET_VIZ", columnName: column.name, viz })
          }
        />

        {loading && (
          <p className="text-sm text-muted-foreground animate-pulse">Loading…</p>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}

        {!loading && !error && column.viz === "frequencies" && freqData && (
          <>
            {freqData.entries.length < 15 && (
              <FrequencyChart entries={freqData.entries} />
            )}
            <FrequencyTable entries={freqData.entries} />
          </>
        )}

        {!loading && !error && column.viz === "distribution" && distData && (
          <DistributionTable data={distData} />
        )}
      </CardContent>
    </Card>
  );
}
