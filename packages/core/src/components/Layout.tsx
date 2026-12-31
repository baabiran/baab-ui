import { useState, type ReactNode } from "react";
import { AppBar, Box, Drawer, IconButton, Toolbar, Typography } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";

export interface BaabLayoutProps {
  title?: ReactNode;
  /** Navigation content. It sits on the start side: right in RTL, left in LTR. */
  drawer?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  drawerWidth?: number;
  children: ReactNode;
}

export function BaabLayout({ title, drawer, actions, footer, drawerWidth = 240, children }: BaabLayoutProps) {
  const [open, setOpen] = useState(false);
  const { settings } = useBaab();
  const paper = { "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" } };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {drawer && (
        <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
          <Drawer variant="temporary" anchor="left" open={open} onClose={() => setOpen(false)}
            sx={{ display: { xs: "block", md: "none" }, ...paper }}>
            {drawer}
          </Drawer>
          <Drawer variant="permanent" anchor="left" open sx={{ display: { xs: "none", md: "block" }, ...paper }}>
            {drawer}
          </Drawer>
        </Box>
      )}
      <Box sx={{ flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <AppBar position="sticky" elevation={0}>
          <Toolbar sx={{ gap: 1 }}>
            {drawer && (
              <IconButton color="inherit" onClick={() => setOpen(true)} sx={{ display: { md: "none" } }}
                aria-label={settings.locale === "fa" ? "باز کردن منو" : "Open menu"}>
                ☰
              </IconButton>
            )}
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>{title}</Typography>
            {actions}
          </Toolbar>
        </AppBar>
        <Box component="main" sx={{ flexGrow: 1, p: 2 }}>{children}</Box>
        {footer && <Box component="footer" sx={{ p: 2, borderTop: 1, borderColor: "divider" }}>{footer}</Box>}
      </Box>
    </Box>
  );
}
