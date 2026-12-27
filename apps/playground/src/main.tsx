import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider, BaabButton, BaabTextField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField, formatDigits } from "@baab/ui-core";

function App() {
  const [locale, setLocale] = useState<"fa" | "en">("fa");
  return (
    <BAABProvider locale={locale}>
      <div style={{ padding: 16 }}>
        <h1>BAAB UI Playground</h1>
        <button onClick={() => setLocale(locale === "fa" ? "en" : "fa")}>
          {locale === "fa" ? "English" : "فارسی"}
        </button>
        <p>Locale: {locale}</p>
        <BaabTextField label="Name" fullWidth />
        <BaabSelect label="City" options={[{label:"Tehran",value:"tehran"},{label:"Mashhad",value:"mashhad"}]} fullWidth />
        <BaabCheckbox label="Agree" />
        <BaabRadioGroup options={[{label:"Yes",value:"yes"},{label:"No",value:"no"}]} />
        <BaabSwitch label="Active" />
        <BaabFormField label="Amount" helperText={formatDigits(12345, locale === "fa" ? "fa" : "en")}><BaabTextField /></BaabFormField>
        <p>{formatDigits(12345, locale === "fa" ? "fa" : "en")}</p>
        <p>۰۱۲۳۴۵۶۷۸۹ 0123456789</p>
      </div>
    </BAABProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
