import { useState } from "react";
import { BaabAssetBrowser, BaabMediaPicker, BaabButton, type BaabMediaAsset } from "@baab/ui-core";

type MediaLibraryDemoProps = {
  fa: boolean;
};

const demoAssets: BaabMediaAsset[] = [
  { id: "cover-1", name: "BAAB cover", src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=640", kind: "image", mimeType: "image/jpeg", alt: "Modern office interior" },
  { id: "cover-2", name: "Workspace photo", src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=640", kind: "image", mimeType: "image/jpeg", alt: "Workspace" },
  { id: "intro-video", name: "Introduction video", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", kind: "video", mimeType: "video/mp4" },
  { id: "brief", name: "Product brief.pdf", src: "#", kind: "document", mimeType: "application/pdf" },
];

export function MediaLibraryDemo({ fa }: MediaLibraryDemoProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<BaabMediaAsset[]>([]);
  return <section style={{ display: "grid", gap: 16, marginBlock: 24 }}>
    <h2>{fa ? "کتابخانه رسانه" : "Media library"}</h2>
    <p>{fa
      ? "رسانه‌ها را جست‌وجو و دسته‌بندی کنید، یک یا چند مورد را انتخاب کنید و پیش‌نمایش آن‌ها را ببینید. اطلاعات و محل ذخیره‌سازی رسانه‌ها توسط محصولی که از این بخش استفاده می‌کند تأمین می‌شود."
      : "Search and filter assets, select one or more items, and open a preview. Asset data and storage are supplied by the consuming product."}</p>
    <BaabButton onClick={() => setOpen(true)}>{fa ? "انتخاب رسانه" : "Open media picker"}</BaabButton>
    <BaabAssetBrowser assets={demoAssets} multiple selectedIds={selected.map((asset) => asset.id)}
      onSelectionChange={(ids) => setSelected(demoAssets.filter((asset) => ids.includes(asset.id)))} />
    <p>{fa ? "موارد انتخاب‌شده:" : "Selected:"} {selected.map((asset) => asset.name).join("، ") || (fa ? "هیچ‌کدام" : "None")}</p>
    <BaabMediaPicker open={open} onClose={() => setOpen(false)} assets={demoAssets} multiple
      onConfirm={setSelected} />
  </section>;
}
