import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { FrequencyEntry } from "@/types/survey";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const LIMIT = 15;

function TableRows({ entries }: { entries: FrequencyEntry[] }) {
  return (
    <>
      {entries.map((e) => (
        <TableRow key={e.value}>
          <TableCell className="font-mono text-xs">{e.value}</TableCell>
          <TableCell className="text-right">{e.count}</TableCell>
          <TableCell className="text-right">{e.percent.toFixed(1)}%</TableCell>
        </TableRow>
      ))}
    </>
  );
}

function FrequencyModal({
  entries,
  onClose,
}: {
  entries: FrequencyEntry[];
  onClose: () => void;
}) {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[80vh] w-full max-w-lg flex-col rounded-xl bg-card shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-sm font-semibold">
            All values ({entries.length})
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded p-1 hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Value</TableHead>
                <TableHead className="text-right">Count</TableHead>
                <TableHead className="text-right">Percent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRows entries={entries} />
            </TableBody>
          </Table>
        </div>
      </div>
    </div>,
    document.body
  );
}

interface FrequencyTableProps {
  entries: FrequencyEntry[];
}

export function FrequencyTable({ entries }: FrequencyTableProps) {
  const [showModal, setShowModal] = useState(false);
  const truncated = entries.length > LIMIT;
  const visible = truncated ? entries.slice(0, LIMIT) : entries;

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Value</TableHead>
            <TableHead className="text-right">Count</TableHead>
            <TableHead className="text-right">Percent</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRows entries={visible} />
        </TableBody>
      </Table>

      {truncated && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowModal(true)}
        >
          Show more ({entries.length - LIMIT} more values)
        </Button>
      )}

      {showModal && (
        <FrequencyModal entries={entries} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
