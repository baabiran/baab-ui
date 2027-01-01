import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { BaabAssetBrowser, type BaabAssetBrowserProps, type BaabMediaAsset } from "./AssetBrowser.js";
import { BaabMediaPreview } from "./MediaPreview.js";

export interface BaabMediaPickerProps extends Omit<BaabAssetBrowserProps, "selectedIds" | "onSelectionChange" | "onOpen"> {
  open: boolean;
  onClose: () => void;
  onConfirm: (assets: BaabMediaAsset[]) => void;
  multiple?: boolean;
  title?: string;
  confirmLabel?: string;
}

/** Controlled picker UI. The consumer owns the asset source and persistence. */
export function BaabMediaPicker({
  open, onClose, onConfirm, assets, multiple = false, loading, emptyMessage, title, confirmLabel,
}: BaabMediaPickerProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [selectedIds, setSelectedIds] = useState<Array<BaabMediaAsset["id"]>>([]);
  const [preview, setPreview] = useState<BaabMediaAsset | null>(null);
  const selected = assets.filter((asset) => selectedIds.includes(asset.id));

  const close = () => { setSelectedIds([]); setPreview(null); onClose(); };
  const confirm = () => { onConfirm(selected); close(); };

  return <Dialog open={open} onClose={close} fullWidth maxWidth="md" aria-labelledby="baab-media-picker-title">
    <DialogTitle id="baab-media-picker-title">{title ?? (fa ? "انتخاب رسانه" : "Choose media")}</DialogTitle>
    <DialogContent dividers>
      {preview ? <>
        <Button onClick={() => setPreview(null)}>{fa ? "بازگشت به کتابخانه" : "Back to library"}</Button>
        <BaabMediaPreview src={preview.src} kind={preview.kind} name={preview.name} alt={preview.alt} />
      </> : <BaabAssetBrowser assets={assets} selectedIds={selectedIds} onSelectionChange={setSelectedIds}
        onOpen={setPreview} multiple={multiple} loading={loading} emptyMessage={emptyMessage} />}
    </DialogContent>
    <DialogActions>
      <Button onClick={close}>{fa ? "انصراف" : "Cancel"}</Button>
      <Button variant="contained" disabled={selected.length === 0} onClick={confirm}>
        {confirmLabel ?? (fa ? "تأیید انتخاب" : "Confirm selection")} ({selected.length})
      </Button>
    </DialogActions>
  </Dialog>;
}
