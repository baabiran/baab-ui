import { Box, CircularProgress, Typography } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";

export interface BaabLoadingProps {
  label?: string;
  size?: number;
}

export function BaabLoading({ label, size }: BaabLoadingProps) {
  const { settings } = useBaab();
  const text = label ?? (settings.locale === "fa" ? "در حال بارگذاری…" : "Loading…");
  return (
    <Box role="status" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <CircularProgress size={size} aria-label={text} />
      <Typography variant="body2">{text}</Typography>
    </Box>
  );
}
