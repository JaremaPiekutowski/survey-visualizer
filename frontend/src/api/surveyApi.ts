import type {
  DistributionResponse,
  FrequencyResponse,
  UploadResponse,
} from "@/types/survey";

export class SessionExpiredError extends Error {
  constructor() {
    super("Session expired — please re-upload your file.");
    this.name = "SessionExpiredError";
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (res.status === 410) throw new SessionExpiredError();
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Request failed");
  }
  return res.json() as Promise<T>;
}

export async function uploadSurvey(file: File): Promise<UploadResponse> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/survey/upload", { method: "POST", body: form });
  return handleResponse<UploadResponse>(res);
}

export async function fetchFrequencies(
  sessionId: string,
  column: string
): Promise<FrequencyResponse> {
  const params = new URLSearchParams({ session_id: sessionId, column });
  const res = await fetch(`/api/survey/frequencies?${params}`);
  return handleResponse<FrequencyResponse>(res);
}

export async function fetchDistribution(
  sessionId: string,
  column: string
): Promise<DistributionResponse> {
  const params = new URLSearchParams({ session_id: sessionId, column });
  const res = await fetch(`/api/survey/distribution?${params}`);
  return handleResponse<DistributionResponse>(res);
}
