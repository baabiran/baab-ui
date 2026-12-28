import { render, screen, fireEvent } from "@testing-library/react";
import { BAABProvider, useBaab, BaabTextField, BaabNumberField, BaabSelect, BaabCheckbox, formatDigits } from "./index";

test("provider sets rtl direction for fa locale", () => {
  render(<BAABProvider locale="fa"><span>ok</span></BAABProvider>);
  expect(document.documentElement.dir).toBe("rtl");
  expect(document.documentElement.lang).toBe("fa");
});

test("setLocale switches direction to ltr for en", () => {
  function Demo() {
    const { setLocale } = useBaab();
    return <button onClick={() => setLocale("en")}>switch</button>;
  }
  render(<BAABProvider locale="fa"><Demo /></BAABProvider>);
  fireEvent.click(screen.getByText("switch"));
  expect(document.documentElement.dir).toBe("ltr");
  expect(document.documentElement.lang).toBe("en");
});

test("formatDigits converts en to fa", () => {
  expect(formatDigits("123", "fa")).toBe("۱۲۳");
});

test("TextField with digits fa renders Persian digits", () => {
  render(<BAABProvider locale="fa"><BaabTextField label="Name" digits="fa" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
});

test("NumberField renders Persian digits in fa locale", () => {
  render(<BAABProvider locale="fa"><BaabNumberField label="Amount" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
});

test("Select renders options", () => {
  render(<BaabSelect label="City" options={[{ label: "تهران", value: "tehran" }]} />);
  expect(screen.getAllByText("City").length).toBeGreaterThan(0);
});

test("Checkbox toggles", () => {
  render(<BaabCheckbox label="Agree" />);
  const cb = screen.getByRole("checkbox");
  expect(cb).not.toBeChecked();
  fireEvent.click(cb);
  expect(cb).toBeChecked();
});
