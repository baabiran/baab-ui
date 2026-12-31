import { Card as MuiCard, CardHeader, CardContent, CardActions, type CardProps } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export type BaabCardProps = Omit<CardProps, "title"> & {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};

export function BaabCard({ title, subtitle, actions, children, ...rest }: BaabCardProps) {
  return (
    <MuiCard variant="outlined" {...rest}>
      {(title || subtitle) && <CardHeader title={title} subheader={subtitle} />}
      {children && <CardContent>{children}</CardContent>}
      {actions && <CardActions>{actions}</CardActions>}
    </MuiCard>
  );
}
