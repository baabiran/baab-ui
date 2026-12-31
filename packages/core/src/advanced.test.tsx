import { render, screen, cleanup } from "@testing-library/react";
import { BAABProvider, BaabBanner, BaabChatMessage } from "./index";
import { BaabDatePicker } from "./date-picker";

afterEach(cleanup);

// 21 March 2026 is 1 Farvardin 1405.
const nowruz = new Date(2026, 2, 21);

test("date picker shows Jalali date with Persian digits", () => {
  render(<BAABProvider locale="fa"><BaabDatePicker label="تاریخ" value={nowruz} /></BAABProvider>);
  const value = document.querySelector("input")!.value.replace(/[^۰-۹0-9/]/g, "");
  expect(value).toBe("۱۴۰۵/۰۱/۰۱");
});

test("date picker is Gregorian in English", () => {
  render(<BAABProvider locale="en"><BaabDatePicker label="Date" value={nowruz} /></BAABProvider>);
  expect(document.querySelector("input")!.value).toContain("2026");
});

test("banner and chat message render", () => {
  render(<><BaabBanner title="T">B</BaabBanner><BaabChatMessage author="Ali">hi</BaabChatMessage></>);
  expect(screen.getByRole("alert")).toHaveTextContent("TB");
  expect(screen.getByRole("article", { name: "Ali" })).toHaveTextContent("hi");
});
