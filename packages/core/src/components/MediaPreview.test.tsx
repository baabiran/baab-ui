import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BaabMediaPreview } from "./MediaPreview.js";

describe("BaabMediaPreview", () => {
  it("renders an accessible image preview", () => {
    render(<BaabMediaPreview src="/assets/banner.webp" kind="image" name="Banner" />);
    expect(screen.getByRole("img", { name: "Banner" })).toHaveAttribute("src", "/assets/banner.webp");
  });

  it("renders a document fallback without attempting to embed unknown content", () => {
    render(<BaabMediaPreview src="/assets/brief.pdf" kind="document" name="Brief.pdf" />);
    expect(screen.getByRole("group", { name: "Document preview unavailable" })).toBeInTheDocument();
    expect(screen.getByText("Brief.pdf")).toBeInTheDocument();
  });

  it("can expose the original asset as a safe external link", () => {
    render(<BaabMediaPreview src="https://example.com/photo.jpg" kind="image" openOriginal />);
    expect(screen.getByRole("link", { name: "Open original" })).toHaveAttribute("rel", "noreferrer");
  });
});
