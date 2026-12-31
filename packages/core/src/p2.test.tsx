import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { BAABProvider, BaabAutocomplete, BaabFileUpload, BaabFileList, BaabStepper, BaabAccordion, formatFileSize } from "./index";
import { BaabTimePicker, BaabDateRangePicker } from "./date-picker";
import { BaabTreeView } from "./tree-view";

afterEach(cleanup);
const wrap = (ui: React.ReactNode) => render(<BAABProvider locale="fa">{ui}</BAABProvider>);
const digits = (s: string) => s.replace(/[^۰-۹0-9/:]/g, "");

test("autocomplete matches Arabic spelling and returns the value", () => {
  const onChange = vi.fn();
  wrap(<BaabAutocomplete label="شهر" onChange={onChange} options={[{ label: "کرمان", value: 1 }, { label: "یزد", value: 2 }]} />);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "كرم" } });
  fireEvent.click(screen.getByRole("option", { name: "کرمان" }));
  expect(onChange).toHaveBeenCalledWith(1);
});

test("file upload rejects wrong type and size", () => {
  const onFiles = vi.fn();
  wrap(<BaabFileUpload multiple accept=".pdf" maxSize={10} onFiles={onFiles} />);
  const ok = new File(["x"], "a.pdf");
  const big = new File(["x".repeat(20)], "b.pdf");
  const wrong = new File(["x"], "c.exe");
  fireEvent.change(document.querySelector('input[type="file"]')!, { target: { files: [ok, big, wrong] } });
  expect(onFiles).toHaveBeenCalledWith([ok]);
  expect(screen.getAllByRole("alert")).toHaveLength(2);
});

test("file list formats size and removes", () => {
  const onRemove = vi.fn();
  wrap(<BaabFileList files={[{ id: 1, name: "a.pdf", size: 1536 }]} onRemove={onRemove} />);
  expect(screen.getByText("۱٫۵ کیلوبایت")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "حذف a.pdf" }));
  expect(onRemove).toHaveBeenCalledWith(1);
  expect(formatFileSize(500, "en")).toBe("500 B");
});

test("stepper shows Persian step numbers", () => {
  wrap(<BaabStepper activeStep={0} steps={[{ label: "الف" }, { label: "ب" }]} />);
  expect(screen.getByText("۲")).toBeInTheDocument();
});

test("accordion keeps one panel open by default", () => {
  wrap(<BaabAccordion items={[{ key: "a", title: "A", content: "1" }, { key: "b", title: "B", content: "2" }]} />);
  fireEvent.click(screen.getByRole("button", { name: /A/ }));
  fireEvent.click(screen.getByRole("button", { name: /B/ }));
  expect(screen.getByRole("button", { name: /A/ })).toHaveAttribute("aria-expanded", "false");
  expect(screen.getByRole("button", { name: /B/ })).toHaveAttribute("aria-expanded", "true");
});

test("time picker shows 24-hour Persian time", () => {
  wrap(<BaabTimePicker label="ساعت" value={new Date(2026, 0, 1, 14, 5)} />);
  expect(digits(document.querySelector("input")!.value)).toBe("۱۴:۰۵");
});

test("date range shows both Jalali dates", () => {
  wrap(<BaabDateRangePicker value={[new Date(2026, 2, 21), new Date(2026, 2, 22)]} />);
  const values = [...document.querySelectorAll("input")].map((i) => digits(i.value));
  expect(values).toEqual(["۱۴۰۵/۰۱/۰۱", "۱۴۰۵/۰۱/۰۲"]);
});

test("tree expands and selects", () => {
  const onSelect = vi.fn();
  wrap(<BaabTreeView onSelect={onSelect} items={[{ id: "r", label: "ریشه", children: [{ id: "c", label: "فرزند" }] }]} />);
  fireEvent.click(screen.getByText("ریشه"));
  fireEvent.click(screen.getByText("فرزند"));
  expect(onSelect).toHaveBeenLastCalledWith("c");
});
