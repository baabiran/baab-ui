import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import {
  BAABProvider, BaabCard, BaabDialog, BaabList, BaabTable, BaabLayout, BaabBadge, BaabLoading, createBaabTheme,
} from "./index";

afterEach(cleanup);
const wrap = (ui: React.ReactNode) => render(<BAABProvider locale="fa">{ui}</BAABProvider>);

test("card shows title, body and actions", () => {
  wrap(<BaabCard title="T" actions={<button>A</button>}>B</BaabCard>);
  for (const text of ["T", "B", "A"]) expect(screen.getByText(text)).toBeInTheDocument();
});

test("dialog is named by its title", () => {
  wrap(<BaabDialog open title="Confirm">body</BaabDialog>);
  expect(screen.getByRole("dialog")).toHaveAccessibleName("Confirm");
});

test("list item is clickable", () => {
  const onClick = vi.fn();
  wrap(<BaabList items={[{ key: 1, primary: "Home", onClick }]} />);
  fireEvent.click(screen.getByRole("button", { name: "Home" }));
  expect(onClick).toHaveBeenCalled();
});

test("table paginates with Persian digits", () => {
  wrap(<BaabTable pageSize={1} rows={[{ n: 10 }, { n: 20 }]} getRowKey={(r) => r.n} columns={[{ key: "n", label: "N" }]} />);
  expect(screen.getByText("۱۰")).toBeInTheDocument();
  expect(screen.getByText("۱–۱ از ۲")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /بعد/ }));
  expect(screen.getByText("۲۰")).toBeInTheDocument();
});

test("table shows empty text", () => {
  wrap(<BaabTable rows={[] as { n: number }[]} getRowKey={(r) => r.n} columns={[{ key: "n", label: "N" }]} />);
  expect(screen.getByText("داده‌ای وجود ندارد")).toBeInTheDocument();
});

test("layout renders content and menu button", () => {
  wrap(<BaabLayout title="App" drawer={<div>menu</div>}>content</BaabLayout>);
  expect(screen.getByText("content")).toBeInTheDocument();
  expect(screen.getByLabelText("باز کردن منو")).toBeInTheDocument();
});

test("badge and loading are localized", () => {
  wrap(<><BaabBadge badgeContent={120}>x</BaabBadge><BaabLoading /></>);
  expect(screen.getByText("۹۹+")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("در حال بارگذاری");
});

test("fa theme carries the MUI Persian locale", () => {
  const props = (createBaabTheme("fa", "rtl") as unknown as { components?: { MuiAlert?: { defaultProps?: { closeText?: string } } } }).components?.MuiAlert?.defaultProps;
  expect(props?.closeText).toBeTruthy();
});
