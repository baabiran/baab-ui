# BAAB Rich Text Editor

## Scope

`BaabRichTextEditor` is a Persian-first, controlled/uncontrolled rich-text input for CMS authoring surfaces. It returns sanitized HTML and does not own persistence, content records, publishing, permissions, media storage or server-side validation.

## Public API

```tsx
import { BaabRichTextEditor } from "@baab/ui-core";

const [html, setHtml] = useState("<p>متن آغازین</p>");

<BaabRichTextEditor
  label="محتوای مقاله"
  value={html}
  onChange={setHtml}
  readOnly={false}
  disabled={false}
/>
```

- `value` + `onChange`: controlled HTML value.
- `defaultValue`: initial value for uncontrolled use.
- `label`, `disabled`, `readOnly`, `minHeight`: presentation and interaction controls.
- `onBlur`: focus-leave notification.
- `extensions`: BAAB-owned toolbar actions receiving a small editor API.
- `onRequestMedia`: lets the consumer open its own media picker and later call the supplied image insertion callback.

The extension API exposes `focus`, `getHTML`, `getText`, `insertHTML` and `insertImage`. All HTML passed through `insertHTML` is sanitized before insertion.

## Included foundation

- Bold, italic, underline and strike-through.
- Heading, ordered/unordered lists and blockquote.
- Links, a basic 2×2 table insertion action, undo/redo.
- Optional media insertion callback and consumer-defined toolbar extensions.
- Persian/English labels, locale-driven RTL/LTR, keyboard editing and accessible textbox semantics.
- Paste sanitization with an allowlist of semantic elements and attributes; scripts, embedded active content, event handlers and unsafe URL schemes are removed.

## Security and integration boundaries

The editor is a client-side UI boundary, not a security boundary for stored content. The consuming product must validate and sanitize content again on the server before persistence or rendering in other contexts. Do not trust HTML received from a browser.

Media source selection, authorization, upload, storage, image processing and asset metadata remain consumer-owned. The editor only inserts a consumer-provided safe image URL.

## Implementation note

This first foundation uses browser editing commands behind a BAAB-owned API and has no additional runtime package dependency. Browser-level behavior and assistive-technology support still require owner verification. A future engine replacement can preserve the BAAB contract and extension boundary.
