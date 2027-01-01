import { Badge, Chip, Avatar, Tooltip } from "../adapters/mui/index.js";
import type { ReactNode, HTMLAttributes, ImgHTMLAttributes } from "react";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabBadgeProps {
  badgeContent?: ReactNode;
  max?: number;
  invisible?: boolean;
  showZero?: boolean;
  children?: ReactNode;
  color?: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
  overlap?: "circular" | "rectangular";
  anchorOrigin?: { vertical: "top" | "bottom"; horizontal: "left" | "right" };
}

export function BaabBadge({ badgeContent, max = 99, ...rest }: BaabBadgeProps) {
  const { settings } = useBaab();
  let content = badgeContent;
  if (typeof content === "number" && content !== 0) {
    content = formatDigits(content > max ? `${max}+` : content, settings.digits);
  }
  return <Badge color="primary" {...rest} max={max} badgeContent={content} />;
}

export interface BaabChipProps {
  label?: ReactNode;
  color?: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
  variant?: "filled" | "outlined";
  size?: "small" | "medium";
  disabled?: boolean;
  clickable?: boolean;
  onDelete?: () => void;
  icon?: ReactNode;
  avatar?: ReactNode;
}
export function BaabChip(props: BaabChipProps) { return <Chip {...props} />; }

export interface BaabAvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  variant?: "circular" | "rounded" | "square";
  children?: ReactNode;
}
export function BaabAvatar(props: BaabAvatarProps) { return <Avatar {...props} />; }

export interface BaabTooltipProps {
  title: ReactNode;
  children: ReactNode;
  placement?: "bottom" | "left" | "right" | "top" | "bottom-end" | "bottom-start" | "left-end" | "left-start" | "right-end" | "right-start" | "top-end" | "top-start";
  arrow?: boolean;
}
export function BaabTooltip(props: BaabTooltipProps) { return <Tooltip arrow {...props} />; }
