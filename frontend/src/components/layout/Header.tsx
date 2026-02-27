import { BarChart2 } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-border bg-card px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <BarChart2 className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">Survey Visualizer</h1>
      </div>
    </header>
  );
}
