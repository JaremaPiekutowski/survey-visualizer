interface UploadStatusProps {
  status: "idle" | "uploading" | "error";
  error?: string;
}

export function UploadStatus({ status, error }: UploadStatusProps) {
  if (status === "uploading") {
    return (
      <p className="mt-2 text-sm text-muted-foreground animate-pulse">
        Uploading and parsing…
      </p>
    );
  }
  if (status === "error" && error) {
    return <p className="mt-2 text-sm text-destructive">{error}</p>;
  }
  return null;
}
