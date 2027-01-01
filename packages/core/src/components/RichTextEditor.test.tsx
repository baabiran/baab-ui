import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BAABProvider } from "../core/provider/index.js";
import { BaabRichTextEditor, sanitizeBaabEditorHTML } from "./RichTextEditor.js";

describe("sanitizeBaabEditorHTML", () => {
  it("removes executable elements, event handlers and unsafe URLs", () => {
    const result = sanitizeBaabEditorHTML('<p onclick="alert(1)">Hello<script>alert(1)</script><a href="javascript:alert(1)">bad</a><img src="javascript:alert(1)" onerror="alert(1)"></p>');
    expect(result).toContain("<p>Hello");
    expect(result).not.toContain("script");
    expect(result).not.toContain("onclick");
    expect(result).not.toContain("javascript:");
    expect(result).not.toContain("<img");
  });

  it("escapes markup-like plain text instead of interpreting it as HTML", () => {
    expect(sanitizeBaabEditorHTML("<p>&lt;img src=x onerror=alert(1)&gt;</p>")).toBe("<p>&lt;img src=x onerror=alert(1)&gt;</p>");
  });

  it("keeps safe formatting, links and table structure", () => {
    const result = sanitizeBaabEditorHTML('<h2>Title</h2><a href="https://example.com" target="_blank">Link</a><table><tbody><tr><td>Cell</td></tr></tbody></table>');
    expect(result).toContain("<h2>Title</h2>");
    expect(result).toContain('rel="noopener noreferrer"');
    expect(result).toContain("<table>");
  });
});

describe("BaabRichTextEditor", () => {
  it("renders a Persian RTL editor with accessible formatting controls", () => {
    render(<BAABProvider><BaabRichTextEditor label="متن مقاله" defaultValue="<p>سلام</p>" /></BAABProvider>);
    expect(screen.getByRole("textbox", { name: "متن مقاله" })).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("button", { name: "ضخیم" })).toBeInTheDocument();
    expect(screen.getByText("سلام")).toBeInTheDocument();
  });

  it("emits sanitized HTML when the user edits content", () => {
    const onChange = vi.fn();
    render(<BAABProvider><BaabRichTextEditor onChange={onChange} /></BAABProvider>);
    const editor = screen.getByRole("textbox", { name: "ویرایشگر متن" });
    editor.innerHTML = '<p>متن امن</p><img src="javascript:bad" onerror="bad" />';
    fireEvent.input(editor);
    expect(onChange).toHaveBeenLastCalledWith("<p>متن امن</p>");
  });
});
