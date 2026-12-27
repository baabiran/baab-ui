import { render, screen } from "@testing-library/react";
import { BaabButton, BaabTextField } from "./index";

test("button renders", () => {
  render(<BaabButton>Click</BaabButton>);
  expect(screen.getByRole("button", { name: "Click" })).toBeInTheDocument();
});

test("textfield renders outlined", () => {
  render(<BaabTextField label="Name" />);
  expect(screen.getByLabelText("Name")).toBeInTheDocument();
});
