import * as Tooltip from "@radix-ui/react-tooltip";
import type { ColumnType, VizType } from "@/types/survey";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface VizSelectorProps {
  columnType: ColumnType;
  value: VizType;
  onChange: (viz: VizType) => void;
}

export function VizSelector({ columnType, value, onChange }: VizSelectorProps) {
  const distributionDisabled = columnType === "categorical";

  return (
    <Select value={value} onValueChange={(v) => onChange(v as VizType)}>
      <SelectTrigger className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="frequencies">Frequencies</SelectItem>
        <Tooltip.Provider delayDuration={200}>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <span className="block">
                <SelectItem
                  value="distribution"
                  disabled={distributionDisabled}
                >
                  Distribution
                </SelectItem>
              </span>
            </Tooltip.Trigger>
            {distributionDisabled && (
              <Tooltip.Portal>
                <Tooltip.Content
                  className="z-50 rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md"
                  sideOffset={4}
                >
                  Distribution is only available for numeric columns
                  <Tooltip.Arrow className="fill-foreground" />
                </Tooltip.Content>
              </Tooltip.Portal>
            )}
          </Tooltip.Root>
        </Tooltip.Provider>
      </SelectContent>
    </Select>
  );
}
