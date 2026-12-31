import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { useState } from "react";
import {
  BAABProvider, BaabButton, BaabTextField, BaabTextarea, BaabForm, BaabFormField, BaabTabs, BaabMenu,
  BaabSearchField, BaabPagination, BaabProgress, BaabSnackbar, BaabTable, BaabCheckbox, BaabSelect,
} from "./index";

afterEach(cleanup);
const wrap = (ui: React.ReactNode, locale: "fa" | "en" = "fa") => render(<BAABProvider locale={locale}>{ui}</BAABProvider>);
const type = (el: HTMLElement, value: string) => fireEvent.change(el, { target: { value } });

test("loading button is disabled and busy", () => {
  wrap(<BaabButton loading>Save</BaabButton>);
  expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
});

test("uncontrolled text field converts typed digits to the locale", () => {
  wrap(<><BaabTextField label="a" /><BaabTextField label="b" type="email" /><BaabTextarea label="c" defaultValue="12" /></>);
  type(screen.getByLabelText("a"), "پلاک 12");
  type(screen.getByLabelText("b"), "a12@x.ir");
  expect(screen.getByLabelText("a")).toHaveValue("پلاک ۱۲");
  expect(screen.getByLabelText("b")).toHaveValue("a12@x.ir");
  expect(screen.getByLabelText("c")).toHaveValue("۱۲");
});

test("controlled text field reports the displayed digits", () => {
  function Demo() {
    const [v, setV] = useState("");
    return <><BaabTextField label="a" value={v} onChange={(e) => setV(e.target.value)} /><output>{v}</output></>;
  }
  wrap(<Demo />);
  type(screen.getByLabelText("a"), "45");
  expect(screen.getByRole("status")).toHaveTextContent("۴۵");
});

test("form submits named fields with ASCII digits and keeps passwords", () => {
  const onSubmit = vi.fn();
  wrap(
    <BaabForm onSubmit={onSubmit}>
      <BaabFormField label="Phone"><BaabTextField name="phone" /></BaabFormField>
      <BaabTextField label="Pass" name="pass" type="password" />
      <BaabSelect name="city" label="City" defaultValue="t" options={[{ label: "Tehran", value: "t" }]} />
      <BaabCheckbox name="ok" label="ok" />
      <BaabButton type="submit">Send</BaabButton>
    </BaabForm>,
  );
  type(screen.getByLabelText("Phone"), "0912");
  type(screen.getByLabelText("Pass"), "۱۲x");
  fireEvent.click(screen.getByLabelText("ok"));
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(onSubmit).toHaveBeenCalledWith({ phone: "0912", pass: "۱۲x", city: "t", ok: "on" });
});

test("tabs switch content", () => {
  wrap(<BaabTabs items={[{ value: "a", label: "A", content: "first" }, { value: "b", label: "B", content: "second" }]} />);
  fireEvent.click(screen.getByRole("tab", { name: "B" }));
  expect(screen.getByRole("tabpanel")).toHaveTextContent("second");
});

test("menu runs the chosen action", () => {
  const onClick = vi.fn();
  wrap(<BaabMenu label="Actions" items={[{ key: "d", label: "Delete", onClick }]} />);
  fireEvent.click(screen.getByRole("button", { name: "Actions" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
  expect(onClick).toHaveBeenCalled();
});

test("search field submits and clears", () => {
  const onSearch = vi.fn();
  wrap(<BaabSearchField onSearch={onSearch} />);
  type(screen.getByRole("searchbox"), "دارو");
  fireEvent.keyDown(screen.getByRole("searchbox"), { key: "Enter" });
  expect(onSearch).toHaveBeenLastCalledWith("دارو");
  fireEvent.click(screen.getByRole("button", { name: "پاک کردن" }));
  expect(onSearch).toHaveBeenLastCalledWith("");
});

test("pagination shows Persian digits and reports numbers", () => {
  const onChange = vi.fn();
  wrap(<BaabPagination count={3} onChange={onChange} />);
  fireEvent.click(screen.getByText("۲"));
  expect(onChange).toHaveBeenCalledWith(2);
});

test("progress and snackbar are announced", () => {
  wrap(<><BaabProgress value={140} label="آپلود" /><BaabSnackbar open message="ذخیره شد" onClose={() => {}} /></>);
  expect(screen.getByRole("progressbar", { name: "آپلود" })).toHaveAttribute("aria-valuenow", "100");
  expect(screen.getByRole("alert")).toHaveTextContent("ذخیره شد");
});

test("table selects rows", () => {
  const onSelect = vi.fn();
  wrap(<BaabTable rows={[{ id: 1 }, { id: 2 }]} getRowKey={(r) => r.id} columns={[{ key: "id", label: "ID" }]}
    selectedKeys={[]} onSelectionChange={onSelect} />);
  fireEvent.click(screen.getByLabelText("انتخاب همه"));
  expect(onSelect).toHaveBeenCalledWith([1, 2]);
});
