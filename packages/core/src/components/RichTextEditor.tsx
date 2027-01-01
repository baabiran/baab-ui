import { useCallback, useEffect, useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { Button, Paper, Stack, Typography } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";

const allowedTags = new Set([
  "P", "BR", "STRONG", "B", "EM", "I", "U", "S", "STRIKE", "UL", "OL", "LI",
  "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE", "A", "TABLE", "THEAD",
  "TBODY", "TR", "TH", "TD", "HR", "IMG",
]);
const voidTags = new Set(["BR", "HR", "IMG"]);
const allowedAttributes = new Set(["href", "src", "alt", "title", "target", "colspan", "rowspan"]);

function safeUrl(value: string, image = false): string | null {
  const url = value.trim();
  if (!url) return null;
  if (/^(https?:|mailto:|tel:)/i.test(url)) return image && !/^https?:/i.test(url) ? null : url;
  if (!/^(\/|\.\.?\/|#)/.test(url) || /^\/\//.test(url)) return null;
  return url;
}

/** Sanitizes pasted and externally supplied HTML using a strict element/attribute allowlist. */
export function sanitizeBaabEditorHTML(html: string): string {
  if (typeof DOMParser === "undefined") return "";
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const cleanNode = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const element = node as HTMLElement;
    const tag = element.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT" || tag === "SVG" || tag === "MATH") return "";
    const children = Array.from(element.childNodes).map(cleanNode).join("");
    if (!allowedTags.has(tag)) return children;
    const attrs: string[] = [];
    for (const attr of Array.from(element.attributes)) {
      const name = attr.name.toLowerCase();
      if (!allowedAttributes.has(name) || name.startsWith("on")) continue;
      if (name === "href" || name === "src") {
        const url = safeUrl(attr.value, tag === "IMG");
        if (url) attrs.push(`${name}="${url.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}"`);
      } else if (name === "target" && tag === "A" && attr.value === "_blank") {
        attrs.push('target="_blank"');
      } else if ((name === "colspan" || name === "rowspan") && /^\d{1,2}$/.test(attr.value)) {
        attrs.push(`${name}="${attr.value}"`);
      } else if (name === "alt" || name === "title") {
        attrs.push(`${name}="${attr.value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}"`);
      }
    }
    if (tag === "A" && attrs.some((attr) => attr.startsWith('target="_blank"'))) attrs.push('rel="noopener noreferrer"');
    if (tag === "IMG" && !attrs.some((attr) => attr.startsWith("src="))) return "";
    return voidTags.has(tag) ? `<${tag.toLowerCase()} ${attrs.join(" ")} />` : `<${tag.toLowerCase()}${attrs.length ? ` ${attrs.join(" ")}` : ""}>${children}</${tag.toLowerCase()}>`;
  };
  return Array.from(parsed.body.childNodes).map(cleanNode).join("");
}

export interface BaabRichTextEditorAPI {
  focus: () => void;
  getHTML: () => string;
  getText: () => string;
  insertHTML: (html: string) => void;
  insertImage: (src: string, alt?: string) => void;
}

export interface BaabRichTextEditorExtension {
  id: string;
  label: string;
  onAction: (editor: BaabRichTextEditorAPI) => void;
}

export interface BaabRichTextEditorProps {
  value?: string;
  defaultValue?: string;
  onChange?: (html: string) => void;
  onBlur?: () => void;
  label?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minHeight?: number;
  extensions?: BaabRichTextEditorExtension[];
  onRequestMedia?: (insertImage: (asset: { src: string; alt?: string }) => void) => void;
}

const labels = {
  fa: { bold: "ضخیم", italic: "مورب", underline: "زیرخط", strike: "خط‌خورده", heading: "عنوان", bullet: "فهرست", ordered: "فهرست شماره‌ای", quote: "نقل‌قول", link: "پیوند", table: "جدول", image: "رسانه", undo: "واگرد", redo: "ازنو", editor: "ویرایشگر متن", empty: "متن خود را اینجا بنویسید..." },
  en: { bold: "Bold", italic: "Italic", underline: "Underline", strike: "Strike", heading: "Heading", bullet: "Bullets", ordered: "Numbered list", quote: "Quote", link: "Link", table: "Table", image: "Media", undo: "Undo", redo: "Redo", editor: "Rich text editor", empty: "Start writing..." },
} as const;

/** BAAB-owned rich text surface. Content serialization and persistence remain consumer-owned. */
export function BaabRichTextEditor({
  value, defaultValue = "", onChange, onBlur, label, disabled = false, readOnly = false,
  minHeight = 220, extensions = [], onRequestMedia,
}: BaabRichTextEditorProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const text = labels[fa ? "fa" : "en"];
  const editorRef = useRef<HTMLDivElement>(null);
  const controlled = value !== undefined;
  const lastValue = useRef(sanitizeBaabEditorHTML(value ?? defaultValue));

  const getHTML = useCallback(() => sanitizeBaabEditorHTML(editorRef.current?.innerHTML ?? ""), []);
  const focus = useCallback(() => editorRef.current?.focus(), []);
  const insertHTML = useCallback((html: string) => {
    const safe = sanitizeBaabEditorHTML(html);
    if (!safe || !editorRef.current) return;
    editorRef.current.focus();
    document.execCommand("insertHTML", false, safe);
    const next = getHTML();
    lastValue.current = next;
    onChange?.(next);
  }, [getHTML, onChange]);
  const apiRef = useRef<BaabRichTextEditorAPI | null>(null);
  apiRef.current = {
    focus, getHTML, getText: () => editorRef.current?.innerText ?? "",
    insertHTML, insertImage: (src, alt = "") => {
      const safe = safeUrl(src, true);
      if (safe) insertHTML(`<img src="${safe.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" alt="${alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" />`);
    },
  };

  useEffect(() => {
    if (!editorRef.current) return;
    const next = sanitizeBaabEditorHTML(value ?? defaultValue);
    if (controlled && next !== lastValue.current) {
      editorRef.current.innerHTML = next;
      lastValue.current = next;
    }
  }, [controlled, value, defaultValue]);

  const runCommand = (command: string, argument?: string) => {
    if (disabled || readOnly) return;
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    const next = getHTML();
    lastValue.current = next;
    onChange?.(next);
  };

  const handleInput = () => {
    if (!editorRef.current) return;
    const next = sanitizeBaabEditorHTML(editorRef.current.innerHTML);
    if (next !== editorRef.current.innerHTML) editorRef.current.innerHTML = next;
    lastValue.current = next;
    onChange?.(next);
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    if (disabled || readOnly) { event.preventDefault(); return; }
    event.preventDefault();
    const html = event.clipboardData.getData("text/html");
    const plain = event.clipboardData.getData("text/plain");
    const escaped = plain.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
    insertHTML(html ? sanitizeBaabEditorHTML(html) : escaped);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!disabled && !readOnly) {
        const href = window.prompt(fa ? "نشانی پیوند را وارد کنید" : "Enter link URL");
        if (href) runCommand("createLink", href);
      }
    }
  };

  const toolbar = [
    { label: text.bold, command: "bold" },
    { label: text.italic, command: "italic" },
    { label: text.underline, command: "underline" },
    { label: text.strike, command: "strikeThrough" },
    { label: text.heading, command: "formatBlock", argument: "<h2>" },
    { label: text.bullet, command: "insertUnorderedList" },
    { label: text.ordered, command: "insertOrderedList" },
    { label: text.quote, command: "formatBlock", argument: "<blockquote>" },
    { label: text.undo, command: "undo" },
    { label: text.redo, command: "redo" },
  ];

  return <Stack spacing={1}>
    {label && <Typography component="label" variant="subtitle2">{label}</Typography>}
    <Paper variant="outlined" sx={{ overflow: "hidden", borderColor: "divider" }}>
      <Stack direction="row" spacing={0.5} useFlexGap flexWrap="wrap" sx={{ p: 1, borderBottom: 1, borderColor: "divider", bgcolor: "background.default" }} aria-label={fa ? "ابزارهای ویرایش متن" : "Text formatting toolbar"}>
        {toolbar.map((item) => <Button key={item.command} size="small" variant="outlined" disabled={disabled || readOnly}
          onMouseDown={(event) => event.preventDefault()} onClick={() => runCommand(item.command, item.argument)}>
          {item.label}
        </Button>)}
        <Button size="small" variant="outlined" disabled={disabled || readOnly} onMouseDown={(event) => event.preventDefault()}
          onClick={() => { const href = window.prompt(fa ? "نشانی پیوند را وارد کنید" : "Enter link URL"); if (href) runCommand("createLink", href); }}>
          {text.link}
        </Button>
        <Button size="small" variant="outlined" disabled={disabled || readOnly} onMouseDown={(event) => event.preventDefault()}
          onClick={() => insertHTML("<table><tbody><tr><td><br /></td><td><br /></td></tr><tr><td><br /></td><td><br /></td></tr></tbody></table><p></p>")}>
          {text.table}
        </Button>
        {onRequestMedia && <Button size="small" variant="outlined" disabled={disabled || readOnly} onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRequestMedia((asset) => apiRef.current?.insertImage(asset.src, asset.alt))}>
          {text.image}
        </Button>}
        {extensions.map((extension) => <Button key={extension.id} size="small" variant="outlined" disabled={disabled || readOnly}
          onMouseDown={(event) => event.preventDefault()} onClick={() => extension.onAction(apiRef.current!)}>
          {extension.label}
        </Button>)}
      </Stack>
      <div ref={editorRef} contentEditable={!disabled && !readOnly} suppressContentEditableWarning
        role="textbox" aria-label={label ?? text.editor} aria-multiline="true" aria-readonly={readOnly || undefined}
        aria-disabled={disabled || undefined} dir={settings.direction} lang={settings.locale}
        onInput={handleInput} onPaste={handlePaste} onKeyDown={handleKeyDown} onBlur={onBlur}
        dangerouslySetInnerHTML={{ __html: sanitizeBaabEditorHTML(value ?? defaultValue) }}
        style={{ minHeight, padding: 16, outline: "none", direction: settings.direction, textAlign: "start", overflowWrap: "anywhere" }} />
    </Paper>
    <Typography variant="caption" color="text.secondary">{fa ? "محتوا به‌صورت HTML امن در اختیار محصول قرار می‌گیرد؛ ذخیره‌سازی با محصول مصرف‌کننده است." : "Sanitized HTML is returned to the consuming product; persistence is consumer-owned."}</Typography>
  </Stack>;
}
