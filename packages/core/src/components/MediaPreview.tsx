import { Box, Chip, Typography } from "../adapters/mui/index.js";

export type BaabMediaKind = "image" | "video" | "audio" | "document";

export interface BaabMediaPreviewProps {
  src: string;
  kind: BaabMediaKind;
  name?: string;
  alt?: string;
  /** Optional URL for opening the original asset in a new tab. */
  openOriginal?: boolean;
}

/** Renders a preview only; fetching, authorization and storage are consumer-owned. */
export function BaabMediaPreview({ src, kind, name, alt, openOriginal = false }: BaabMediaPreviewProps) {
  const content = (() => {
    switch (kind) {
      case "image":
        return <img src={src} alt={alt ?? name ?? ""} loading="lazy" style={{ display: "block", maxWidth: "100%", maxHeight: 420, objectFit: "contain" }} />;
      case "video":
        return <video src={src} controls preload="metadata" aria-label={name ?? "Video preview"} style={{ display: "block", width: "100%", maxHeight: 420 }} />;
      case "audio":
        return <audio src={src} controls preload="metadata" aria-label={name ?? "Audio preview"} style={{ width: "100%" }} />;
      default:
        return <Box role="group" aria-label="Document preview unavailable" sx={{ p: 3, textAlign: "center" }}>
          <Chip label="DOCUMENT" />
          <Typography variant="body2" sx={{ mt: 1 }}>{name ?? "Preview unavailable"}</Typography>
        </Box>;
    }
  })();

  return <Box sx={{ width: "100%", minWidth: 0 }}>
    {content}
    {openOriginal && <Typography component="a" href={src} target="_blank" rel="noreferrer" variant="body2">
      Open original
    </Typography>}
  </Box>;
}
