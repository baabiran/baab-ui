import { IconButton, LinearProgress, List, ListItem, ListItemText, Typography } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export function formatFileSize(bytes: number, locale: "fa" | "en"): string {
  const units = locale === "fa" ? ["بایت", "کیلوبایت", "مگابایت", "گیگابایت"] : ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) { size /= 1024; unit += 1; }
  const rounded = String(Math.round(size * 10) / 10);
  const number = locale === "fa" ? formatDigits(rounded, "fa").replace(".", "٫") : rounded;
  return `${number} ${units[unit]}`;
}

export interface BaabFileItem {
  id: string | number;
  name: string;
  size?: number;
  /** 0 to 100 while uploading. */
  progress?: number;
  error?: string;
}

export interface BaabFileListProps {
  files: BaabFileItem[];
  onRemove?: (id: BaabFileItem["id"]) => void;
  onDownload?: (id: BaabFileItem["id"]) => void;
  loading?: boolean;
}

export function BaabFileList({ files, onRemove, onDownload, loading }: BaabFileListProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  if (loading) return <LinearProgress aria-label={fa ? "در حال بارگذاری" : "Loading"} />;
  if (!files.length) return <Typography variant="body2">{fa ? "فایلی وجود ندارد" : "No files"}</Typography>;
  return (
    <List>
      {files.map((file) => (
        <ListItem key={file.id} divider sx={{ gap: 1, flexWrap: "wrap" }}>
          <ListItemText
            sx={{ textAlign: "start", minWidth: 0, overflowWrap: "anywhere" }}
            primary={<bdi>{file.name}</bdi>}
            secondary={file.error ?? (file.size === undefined ? undefined : formatFileSize(file.size, settings.locale))}
            secondaryTypographyProps={{ color: file.error ? "error" : "text.secondary" }}
          />
          {onDownload && (
            <IconButton aria-label={`${fa ? "دانلود" : "Download"} ${file.name}`} onClick={() => onDownload(file.id)}>⤓</IconButton>
          )}
          {onRemove && (
            <IconButton aria-label={`${fa ? "حذف" : "Remove"} ${file.name}`} onClick={() => onRemove(file.id)}>✕</IconButton>
          )}
          {file.progress !== undefined && file.progress < 100 && (
            <LinearProgress variant="determinate" value={file.progress} aria-label={file.name} sx={{ width: "100%" }} />
          )}
        </ListItem>
      ))}
    </List>
  );
}
