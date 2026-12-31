import { Badge, Chip, Avatar, Tooltip, type BadgeProps, type ChipProps, type AvatarProps, type TooltipProps } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export type BaabBadgeProps = BadgeProps;

export function BaabBadge({ badgeContent, max = 99, ...rest }: BaabBadgeProps) {
  const { settings } = useBaab();
  let content = badgeContent;
  if (typeof content === "number" && content !== 0) {
    content = formatDigits(content > max ? `${max}+` : content, settings.digits);
  }
  return <Badge color="primary" {...rest} max={max} badgeContent={content} />;
}

export type BaabChipProps = ChipProps;
export function BaabChip(props: BaabChipProps) {
  return <Chip {...props} />;
}

export type BaabAvatarProps = AvatarProps;
export function BaabAvatar(props: BaabAvatarProps) {
  return <Avatar {...props} />;
}

export type BaabTooltipProps = TooltipProps;
export function BaabTooltip(props: BaabTooltipProps) {
  return <Tooltip arrow {...props} />;
}
