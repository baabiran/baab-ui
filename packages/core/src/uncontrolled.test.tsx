import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { BaabRadioGroup, BaabSelect, BaabSwitch } from "./index";

afterEach(cleanup);
const options = [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }];

test("radio group works without a value prop", () => {
  render(<BaabRadioGroup options={options} />);
  fireEvent.click(screen.getByLabelText("No"));
  expect(screen.getByLabelText("No")).toBeChecked();
});

test("select works without a value prop", () => {
  render(<BaabSelect label="Answer" options={options} />);
  fireEvent.mouseDown(screen.getByRole("combobox"));
  fireEvent.click(within(screen.getByRole("listbox")).getByText("No"));
  expect(screen.getByRole("combobox")).toHaveTextContent("No");
});

test("switch works without a checked prop", () => {
  render(<BaabSwitch label="Active" />);
  const input = screen.getByLabelText("Active");
  fireEvent.click(input);
  expect(input).toBeChecked();
});
