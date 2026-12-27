import { render, screen, fireEvent } from "@testing-library/react";
import { BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField } from "./index";

test("select renders", () => {
  render(<BaabSelect label="City" options={[{label:"Tehran",value:"tehran"}]} />);
  expect(screen.getAllByText("City").length).toBeGreaterThan(0);
});

test("checkbox renders", () => {
  render(<BaabCheckbox label="Agree" />);
  expect(screen.getByText("Agree")).toBeInTheDocument();
});

test("radiogroup renders", () => {
  render(<BaabRadioGroup options={[{label:"Yes",value:"yes"}]} />);
  expect(screen.getByText("Yes")).toBeInTheDocument();
});

test("switch renders", () => {
  render(<BaabSwitch label="Active" />);
  expect(screen.getByText("Active")).toBeInTheDocument();
});

test("formfield renders", () => {
  render(<BaabFormField label="Name" helperText="help"><input /></BaabFormField>);
  expect(screen.getByText("help")).toBeInTheDocument();
});
