export type ColumnType = "numeric" | "categorical";
export type VizType = "frequencies" | "distribution";

export interface ColumnInfo {
  name: string;
  type: ColumnType;
  null_count: number;
  total_count: number;
}

export interface UploadResponse {
  session_id: string;
  columns: ColumnInfo[];
}

export interface FrequencyEntry {
  value: string;
  count: number;
  percent: number;
}

export interface FrequencyResponse {
  column: string;
  entries: FrequencyEntry[];
}

export interface DistributionResponse {
  column: string;
  min: number;
  p25: number;
  median: number;
  p75: number;
  max: number;
  mean: number;
  std: number;
}
