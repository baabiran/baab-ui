import { Card as MuiCard, CardHeader, CardContent, CardActions } from "../adapters/mui/index.js";
import type { HTMLAttributes, ReactNode } from "react";

export interface BaabCardProps extends HTMLAttributes<HTMLDivElement> {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

export function BaabCard({ title, subtitle, actions, children, ...rest }: BaabCardProps) {
  return (
    <MuiCard variant="outlined" {...rest}>
      {(title || subtitle) && <CardHeader title={title} subheader={subtitle} />}
      {children && <CardContent>{children}</CardContent>}
      {actions && <CardActions>{actions}</CardActions>}
    </MuiCard>
  );
}
