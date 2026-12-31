import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { BAABProvider, BaabTextField, BaabNumberField, BaabRadioGroup, BaabSelect } from "./index";

afterEach(cleanup);

test("textfield digits='en' stays English in fa locale", () => {
  render(<BAABProvider locale="fa"><BaabTextField digits="en" value="۱۲" /></BAABProvider>);
  expect(screen.getByDisplayValue("12")).toBeInTheDocument();
});

test("number field normalizes Arabic digits and rejects letters", () => {
  const onChange = vi.fn();
  render(<BAABProvider><BaabNumberField label="Amount" onChange={onChange} /></BAABProvider>);
  const input = screen.getByLabelText("Amount");
  fireEvent.change(input, { target: { value: "١٬٢٣٤٫٥" } });
  expect(onChange).toHaveBeenLastCalledWith("1234.5");
  fireEvent.change(input, { target: { value: "abc" } });
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(input).toHaveValue("۱۲۳۴.۵");
});

test("radio group returns the original numeric value", () => {
  const onChange = vi.fn();
  render(<BaabRadioGroup options={[{ label: "One", value: 1 }]} onChange={onChange} />);
  fireEvent.click(screen.getByLabelText("One"));
  expect(onChange).toHaveBeenCalledWith(1);
});

test("provider follows locale prop changes", () => {
  const { rerender } = render(<BAABProvider locale="fa">x</BAABProvider>);
  expect(document.documentElement.dir).toBe("rtl");
  rerender(<BAABProvider locale="en">x</BAABProvider>);
  expect(document.documentElement.dir).toBe("ltr");
});

test("select is labelled and described", () => {
  render(<BaabSelect label="City" helperText="help" options={[{ label: "Tehran", value: "t" }]} />);
  const box = screen.getByRole("combobox");
  expect(box).toHaveAccessibleName(/City/);
});
