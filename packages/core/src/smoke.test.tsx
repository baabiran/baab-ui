import { render, screen } from "@testing-library/react";
import { BAABProvider } from "./core/provider";

test("provider renders", () => {
  render(
    <BAABProvider locale="fa">
      <span>ok</span>
    </BAABProvider>
  );
  expect(screen.getByText("ok")).toBeInTheDocument();
});
