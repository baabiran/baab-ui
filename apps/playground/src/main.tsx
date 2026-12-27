import React from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider, useBaab, BaabButton, BaabTextField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField, BaabNumberField, formatDigits } from "@baab/ui-core";

function Demo() {
  const { settings, setLocale } = useBaab();
  const [checked, setChecked] = React.useState(false);
  const [amount, setAmount] = React.useState("12345");
  return (
    <div dir={settings.direction} style={{ textAlign: settings.direction === "rtl" ? "right" : "left", padding: 16 }}>
      <h1>{settings.locale === "fa" ? "پلی‌گراند BAAB UI" : "BAAB UI Playground"}</h1>
      <button onClick={() => setLocale(settings.locale === "fa" ? "en" : "fa")}>
        {settings.locale === "fa" ? "English" : "فارسی"}
      </button>
      <p>Locale: {settings.locale} / Direction: {settings.direction}</p>
      <BaabTextField label={settings.locale === "fa" ? "نام" : "Name"} fullWidth digits="none" />
      <BaabNumberField label={settings.locale === "fa" ? "مبلغ" : "Amount"} value={amount} onChange={setAmount} fullWidth />
      <BaabSelect label={settings.locale === "fa" ? "شهر" : "City"} options={[{label:"تهران",value:"tehran"},{label:"مشهد",value:"mashhad"}]} fullWidth />
      <BaabCheckbox label={settings.locale === "fa" ? "تایید" : "Agree"} checked={checked} onChange={setChecked} />
      <BaabRadioGroup options={[{label: settings.locale === "fa" ? "بله" : "Yes", value:"yes"},{label: settings.locale === "fa" ? "خیر" : "No", value:"no"}]} />
      <BaabSwitch label={settings.locale === "fa" ? "فعال" : "Active"} />
      <p>{formatDigits(1234567890, settings.locale === "fa" ? "fa" : "en")}</p>
      <BaabButton>{settings.locale === "fa" ? "ارسال" : "Submit"}</BaabButton>
    </div>
  );
}

function App() {
  return (
    <BAABProvider locale="fa">
      <Demo />
    </BAABProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
