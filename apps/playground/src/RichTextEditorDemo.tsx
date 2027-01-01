import { useState } from "react";
import { BaabRichTextEditor, type BaabRichTextEditorExtension } from "@baab/ui-core";

type RichTextEditorDemoProps = { fa: boolean };

export function RichTextEditorDemo({ fa }: RichTextEditorDemoProps) {
  const [value, setValue] = useState(fa
    ? "<h2>معرفی باب ایران</h2><p>فناوری، زیرساخت و هوشمندی برای سازمان‌ها.</p><ul><li>راهکارهای نرم‌افزاری</li><li>زیرساخت فناوری اطلاعات</li></ul>"
    : "<h2>About BAAB IRAN</h2><p>Technology, infrastructure and intelligence for organizations.</p><ul><li>Software solutions</li><li>IT infrastructure</li></ul>");
  const extensions: BaabRichTextEditorExtension[] = [{
    id: "insert-callout",
    label: fa ? "افزودن پیام" : "Insert callout",
    onAction: (editor) => editor.insertHTML(fa
      ? "<blockquote><p>این متن یک پیام برجسته است.</p></blockquote>"
      : "<blockquote><p>This is a highlighted note.</p></blockquote>"),
  }];

  return <section style={{ display: "grid", gap: 16, marginBlock: 24 }}>
    <h2>{fa ? "ویرایشگر متن غنی" : "Rich text editor"}</h2>
    <p>{fa
      ? "ویرایشگر متن فارسی با ابزارهای قالب‌بندی، جدول، پیوند، درج رسانه و امکان توسعه از طریق افزونه‌ها."
      : "A Persian-ready editor with formatting, tables, links, media insertion and a small extension API."}</p>
    <BaabRichTextEditor label={fa ? "محتوای مقاله" : "Article content"} value={value} onChange={setValue}
      extensions={extensions}
      onRequestMedia={(insertImage) => insertImage({
        src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
        alt: fa ? "فضای کاری مدرن" : "Modern workspace",
      })} />
    <div>
      <strong>{fa ? "خروجی HTML امن" : "Sanitized HTML output"}</strong>
      <pre dir="ltr" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", padding: 12, borderRadius: 8, background: "#f4f6f5" }}>{value}</pre>
    </div>
  </section>;
}
