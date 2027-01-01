import { fireEvent, render, screen } from "@testing-library/react";
import { BAABProvider, BaabCheckbox, BaabSwitch, BaabTextField, BaabNumberField, useBaab } from "./index.js";

describe("BAAB locale and control behavior", () => {
  it("uses Persian digits for text input by default in fa locale", () => {
    render(<BAABProvider locale="fa"><BaabTextField label="نام" value="123" /></BAABProvider>);
    expect(screen.getByDisplayValue("۱۲۳")).toBeInTheDocument();
  });

  it("converts typed Latin digits to Persian in an uncontrolled fa text field", () => {
    render(<BAABProvider locale="fa"><BaabTextField label="نام" /></BAABProvider>);
    const input = screen.getByRole("textbox", { name: "نام" });
    fireEvent.change(input, { target: { value: "Ali 123" } });
    expect(input).toHaveValue("Ali ۱۲۳");
  });

  it("uses Latin digits for text input by default in en locale", () => {
    render(<BAABProvider locale="en"><BaabTextField label="Name" value="۱۲۳" /></BAABProvider>);
    expect(screen.getByDisplayValue("123")).toBeInTheDocument();
  });

  it("converts typed Persian digits to Latin in an uncontrolled en text field", () => {
    render(<BAABProvider locale="en"><BaabTextField label="Name" /></BAABProvider>);
    const input = screen.getByRole("textbox", { name: "Name" });
    fireEvent.change(input, { target: { value: "Ali ۱۲۳" } });
    expect(input).toHaveValue("Ali 123");
  });

  it("keeps email and password values untouched by locale digit formatting", () => {
    render(<BAABProvider locale="fa">
      <BaabTextField label="Email" type="email" value="user123@example.com" />
      <BaabTextField label="Password" type="password" value="123456" />
    </BAABProvider>);
    expect(screen.getByDisplayValue("user123@example.com")).toBeInTheDocument();
    expect(screen.getByDisplayValue("123456")).toBeInTheDocument();
  });

  it("toggles an uncontrolled checkbox", () => {
    render(<BaabCheckbox label="موافقت" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it("reports the next value from a controlled checkbox", () => {
    const onChange = vi.fn();
    render(<BaabCheckbox label="Agree" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("reports the next value from a controlled switch", () => {
    const onChange = vi.fn();
    render(<BaabSwitch label="Active" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("converts Persian digits to a normalized number value", () => {
    const onChange = vi.fn();
    render(<BAABProvider locale="fa"><BaabNumberField label="مبلغ" value="" onChange={onChange} /></BAABProvider>);
    fireEvent.change(screen.getByLabelText("مبلغ"), { target: { value: "۱۲۳۴" } });
    expect(onChange).toHaveBeenCalledWith("1234");
  });

  it("switches document direction when locale changes", () => {
    function SwitchLocale() {
      const { settings, setLocale } = useBaab();
      return <button onClick={() => setLocale(settings.locale === "fa" ? "en" : "fa")}>switch</button>;
    }
    render(<BAABProvider locale="fa"><SwitchLocale /></BAABProvider>);
    expect(document.documentElement.dir).toBe("rtl");
    fireEvent.click(screen.getByRole("button", { name: "switch" }));
    expect(document.documentElement.dir).toBe("ltr");
  });
});
