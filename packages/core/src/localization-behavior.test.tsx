import { render, screen, fireEvent } from "@testing-library/react";
import { BAABProvider, useBaab, BaabTextField, BaabNumberField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch } from "./index";

test("TextField default Persian digits in fa locale", () => {
  render(<BAABProvider locale="fa"><BaabTextField label="Name" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
});

test("TextField default English digits in en locale", () => {
  render(<BAABProvider locale="en"><BaabTextField label="Name" value="۱۲۳" /></BAABProvider>);
  expect(screen.getByDisplayValue("123")).toBeInTheDocument();
});

test("TextField explicit digits config", () => {
  render(<BAABProvider locale="fa"><BaabTextField label="Name" digits="none" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("123")).toBeInTheDocument();
  render(<BAABProvider locale="en"><BaabTextField label="Name" digits="fa" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
});

test("Locale switching updates direction", () => {
  function Demo() {
    const { setLocale, settings } = useBaab();
    return <button onClick={() => setLocale(settings.locale === "fa" ? "en" : "fa")}>{settings.locale}</button>;
  }
  render(<BAABProvider locale="fa"><Demo /></BAABProvider>);
  expect(document.documentElement.dir).toBe("rtl");
  fireEvent.click(screen.getByRole("button"));
  expect(document.documentElement.dir).toBe("ltr");
  fireEvent.click(screen.getByRole("button"));
  expect(document.documentElement.dir).toBe("rtl");
});

test("NumberField input and display", () => {
  const onChange = vi.fn();
  render(<BAABProvider locale="fa"><BaabNumberField label="Amount" value="123" onChange={onChange} /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
  const input = screen.getByDisplayValue("۱۲۳") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "۴۵۶" } });
  expect(onChange).toHaveBeenCalled();
});

test("Select selection string value", () => {
  const onChange = vi.fn();
  const { container } = render(<BaabSelect label="City" value="" onChange={onChange} options={[{ label: "Tehran", value: "tehran" }, { label: "Mashhad", value: "mashhad" }]} />);
  const input = container.querySelector("input") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "mashhad" } });
  expect(onChange).toHaveBeenCalledWith("mashhad");
});

test("Select selection numeric value", () => {
  render(<BaabSelect label="Num" value={2} onChange={() => {}} options={[{ label: "One", value: 1 }, { label: "Two", value: 2 }]} />);
  expect(screen.getByText("Two")).toBeInTheDocument();
});

test("Checkbox uncontrolled toggles", () => {
  render(<BaabCheckbox label="Agree" />);
  const cb = screen.getByRole("checkbox");
  expect(cb).not.toBeChecked();
  fireEvent.click(cb);
  expect(cb).toBeChecked();
});

test("Checkbox controlled", () => {
  const onChange = vi.fn();
  render(<BaabCheckbox label="Agree" checked={true} onChange={onChange} />);
  fireEvent.click(screen.getByRole("checkbox"));
  expect(onChange).toHaveBeenCalledWith(false);
});

test("RadioGroup interaction", () => {
  const onChange = vi.fn();
  render(<BaabRadioGroup value="yes" onChange={onChange} options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} />);
  const no = screen.getByLabelText("No");
  fireEvent.click(no);
  expect(onChange).toHaveBeenCalledWith("no");
});

test("Switch interaction", () => {
  const onChange = vi.fn();
  render(<BaabSwitch label="Active" checked={false} onChange={onChange} />);
  const sw = screen.getByRole("checkbox");
  fireEvent.click(sw);
  expect(onChange).toHaveBeenCalledWith(true);
});

test("Provider RTL/LTR behavior", () => {
  const { unmount } = render(<BAABProvider locale="fa"><span>x</span></BAABProvider>);
  expect(document.documentElement.dir).toBe("rtl");
  unmount();
  render(<BAABProvider locale="en"><span>x</span></BAABProvider>);
  expect(document.documentElement.dir).toBe("ltr");
});
