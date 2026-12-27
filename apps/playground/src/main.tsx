import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider, useBaab, BaabButton, BaabTextField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField, formatDigits } from "@baab/ui-core";

function Demo() {
  const { settings, setLocale } = useBaab();
  return (
    <div dir={settings.direction} style={{ textAlign: settings.direction === "rtl" ? "right" : "left", padding: 16 }}>
      <h1>{settings.locale === "fa" ? "پلی‌گراند BAAB UI" : "BAAB UI Playground"}</h1>
      <button onClick={() => setLocale(settings.locale === "fa" ? "en" : "fa")}>
        {settings.locale === "fa" ? "English" : "فارسی"}
      </button>
      <p>Locale: {settings.locale} / Direction: {settings.direction}</p>
      <p>ارقام فارسی: {formatDigits(1234567890, "fa")} | English: {formatDigits(1234567890, "en")}</p>
      <BaabTextField label={settings.locale === "fa" ? "نام" : "Name"} fullWidth />
      <BaabSelect label={settings.locale === "fa" ? "شهر" : "City"} options={[{label:"تهران",value:"tehran"},{label:"مشهد",value:"mashhad"}]} fullWidth />
      <BaabCheckbox label={settings.locale === "fa" ? "تایید" : "Agree"} />
      <BaabRadioGroup options={[{label: settings.locale === "fa" ? "بله" : "Yes", value:"yes"},{label: settings.locale === "fa" ? "خیر" : "No", value:"no"}]} />
      <BaabSwitch label={settings.locale === "fa" ? "فعال" : "Active"} />
      <BaabFormField label={settings.locale === "fa" ? "مبلغ" : "Amount"} helperText={formatDigits(12345.67, settings.locale === "fa" ? "fa" : "en")}><BaabTextField /></BaabFormField>
      <BaabButton>{settings.locale === "fa" ? "ارسال" : "Submit"}</BaabButton>
    </div>
  );
}

function App() {
  const [locale, setLocale] = useState<"fa" | "en">("fa");
  return (
    <BAABProvider locale={locale}>
      <Demo />
    </BAABProvider>
  );
}

// allow Demo to switch via provider? Demo uses useBaab setLocale; but App state won't update. Better let provider manage. Remove outer state.
function App2() {
  return (
    <BAABProvider locale="fa">
      <Demo />
    </BAABProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App2 />);
