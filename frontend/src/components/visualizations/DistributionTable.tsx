import type { DistributionResponse } from "@/types/survey";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

interface DistributionTableProps {
  data: DistributionResponse;
}

const ROWS: { label: string; key: keyof DistributionResponse }[] = [
  { label: "Min", key: "min" },
  { label: "Q1 (25th percentile)", key: "p25" },
  { label: "Median (50th percentile)", key: "median" },
  { label: "Q3 (75th percentile)", key: "p75" },
  { label: "Max", key: "max" },
  { label: "Mean", key: "mean" },
  { label: "Std Dev", key: "std" },
];

export function DistributionTable({ data }: DistributionTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Statistic</TableHead>
          <TableHead className="text-right">Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map(({ label, key }) => (
          <TableRow key={key}>
            <TableCell>{label}</TableCell>
            <TableCell className="text-right font-mono">
              {(data[key] as number).toFixed(4)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
