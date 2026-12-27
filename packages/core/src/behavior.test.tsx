import { render, screen, fireEvent } from "@testing-library/react";
import { BaabCheckbox, BaabNumberField } from "./index";
import { BAABProvider } from "./core/provider";

test("checkbox uncontrolled toggles", () => {
  render(<BaabCheckbox label="Agree" />);
  const cb = screen.getByRole("checkbox");
  expect(cb).not.toBeChecked();
  fireEvent.click(cb);
  expect(cb).toBeChecked();
});

test("checkbox controlled", () => {
  const onChange = vi.fn();
  render(<BaabCheckbox label="Agree" checked={true} onChange={onChange} />);
  fireEvent.click(screen.getByRole("checkbox"));
  expect(onChange).toHaveBeenCalledWith(false);
});

test("number field renders", () => {
  render(<BAABProvider locale="fa"><BaabNumberField label="Amount" value="123" /></BAABProvider>);
  expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
});
