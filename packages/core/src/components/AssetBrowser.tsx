import { useMemo, useState } from "react";
import { Box, Button, Card, CardContent, Chip, Stack, Typography, TextField } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { BaabMediaPreview, type BaabMediaKind } from "./MediaPreview.js";

export interface BaabMediaAsset {
  id: string | number;
  name: string;
  src: string;
  kind: BaabMediaKind;
  mimeType?: string;
  size?: number;
  alt?: string;
}

export interface BaabAssetBrowserProps {
  assets: BaabMediaAsset[];
  selectedIds?: Array<BaabMediaAsset["id"]>;
  onSelectionChange?: (ids: Array<BaabMediaAsset["id"]>) => void;
  onOpen?: (asset: BaabMediaAsset) => void;
  multiple?: boolean;
  loading?: boolean;
  emptyMessage?: string;
}

const kindLabels = {
  fa: { all: "همه", image: "تصویر", video: "ویدئو", audio: "صوت", document: "سند", choose: "انتخاب", noAssets: "فایلی برای نمایش وجود ندارد", search: "جستجوی فایل‌ها", loading: "در حال بارگذاری..." },
  en: { all: "All", image: "Images", video: "Videos", audio: "Audio", document: "Documents", choose: "Select", noAssets: "No assets to display", search: "Search assets", loading: "Loading..." },
} as const;

/** A presentational asset browser. It never uploads, deletes or persists files. */
export function BaabAssetBrowser({
  assets, selectedIds = [], onSelectionChange, onOpen, multiple = false, loading = false, emptyMessage,
}: BaabAssetBrowserProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const labels = kindLabels[fa ? "fa" : "en"];
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | BaabMediaKind>("all");
  const visible = useMemo(() => assets.filter((asset) =>
    (kind === "all" || asset.kind === kind) && asset.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  ), [assets, kind, query]);

  const toggle = (asset: BaabMediaAsset) => {
    if (!onSelectionChange) { onOpen?.(asset); return; }
    const exists = selectedIds.includes(asset.id);
    const next = exists ? selectedIds.filter((id) => id !== asset.id) : multiple ? [...selectedIds, asset.id] : [asset.id];
    onSelectionChange(next);
  };

  return <Box sx={{ width: "100%", minWidth: 0 }}>
    <TextField fullWidth size="small" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={labels.search} inputProps={{ "aria-label": labels.search }} />
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ my: 2 }}>
      {(["all", "image", "video", "audio", "document"] as const).map((value) =>
        <Button key={value} size="small" variant={kind === value ? "contained" : "outlined"} onClick={() => setKind(value)}>
          {value === "all" ? labels.all : labels[value]}
        </Button>
      )}
    </Stack>
    {loading ? <Typography role="status">{labels.loading}</Typography> : visible.length === 0
      ? <Typography role="status">{emptyMessage ?? labels.noAssets}</Typography>
      : <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 2 }}>
        {visible.map((asset) => {
          const selected = selectedIds.includes(asset.id);
          return <Card key={asset.id} variant="outlined" sx={{ minWidth: 0, outline: selected ? "2px solid" : "none", outlineColor: "primary.main" }}>
            <Box component="button" type="button" onClick={() => toggle(asset)} aria-pressed={selected}
              aria-label={`${labels.choose} ${asset.name}`} sx={{ display: "block", border: 0, p: 0, width: "100%", bgcolor: "transparent", cursor: "pointer", textAlign: "start" }}>
              {asset.kind === "image"
                ? <Box component="img" src={asset.src} alt={asset.alt ?? asset.name} loading="lazy" sx={{ display: "block", width: "100%", height: 116, objectFit: "cover" }} />
                : <Box sx={{ height: 116, display: "grid", placeItems: "center", bgcolor: "action.hover" }}><Chip label={labels[asset.kind]} /></Box>}
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="body2" noWrap title={asset.name}>{asset.name}</Typography>
                {asset.mimeType && <Typography variant="caption" color="text.secondary" noWrap>{asset.mimeType}</Typography>}
              </CardContent>
            </Box>
            {onOpen && <Button size="small" fullWidth onClick={() => onOpen(asset)}>{fa ? "پیش‌نمایش" : "Preview"}</Button>}
          </Card>;
        })}
      </Box>}
  </Box>;
}

export { BaabMediaPreview };
