import { Box, Paper, Typography } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export interface BaabChatMessageProps {
  children: ReactNode;
  author?: string;
  time?: string;
  /** Messages sent by the current user sit on the end side. */
  own?: boolean;
}

export function BaabChatMessage({ children, author, time, own = false }: BaabChatMessageProps) {
  return (
    <Box sx={{ display: "flex", justifyContent: own ? "flex-end" : "flex-start", my: 1 }}>
      <Paper
        component="article"
        elevation={0}
        aria-label={author}
        sx={{ px: 2, py: 1, maxWidth: "75%", bgcolor: own ? "primary.main" : "grey.100", color: own ? "primary.contrastText" : "text.primary" }}
      >
        {author && <Typography variant="caption" component="div" sx={{ fontWeight: 700 }}>{author}</Typography>}
        {/* dir="auto" keeps English messages readable inside a Persian chat. */}
        <Typography variant="body2" dir="auto" sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{children}</Typography>
        {time && <Typography variant="caption" component="div" sx={{ opacity: 0.7, textAlign: "end" }}>{time}</Typography>}
      </Paper>
    </Box>
  );
}
