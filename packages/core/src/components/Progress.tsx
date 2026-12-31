import { Box, LinearProgress, Typography } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabProgressProps {
  /** 0 to 100. Omit when the duration is unknown. */
  value?: number;
  label?: string;
}

export function BaabProgress({ value, label }: BaabProgressProps) {
  const { settings } = useBaab();
  const determinate = value !== undefined;
  const clamped = determinate ? Math.min(100, Math.max(0, value)) : undefined;
  return (
    <Box>
      {(label || determinate) && (
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
          <Typography variant="body2">{label}</Typography>
          {determinate && (
            <Typography variant="body2">
              {formatDigits(Math.round(clamped!), settings.digits)}{settings.locale === "fa" ? "٪" : "%"}
            </Typography>
          )}
        </Box>
      )}
      <LinearProgress
        variant={determinate ? "determinate" : "indeterminate"}
        value={clamped}
        aria-label={label ?? (settings.locale === "fa" ? "پیشرفت" : "Progress")}
      />
    </Box>
  );
}
