import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider, useBaab, BaabButton, BaabTextField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField, BaabNumberField, formatDigits } from "@baab/ui-core";

function Demo() {
  const { settings, setLocale } = useBaab();
  const [checked, setChecked] = React.useState(false);
  const [switchOn, setSwitchOn] = React.useState(false);
  const [amount, setAmount] = React.useState<string>("");
  const [city, setCity] = React.useState<string | number>("tehran");
  const isFa = settings.locale === "fa";
  return (
    <div dir={settings.direction} lang={settings.locale}>
      <header>
        <h1>{isFa ? "پلی‌گراند BAAB UI" : "BAAB UI Playground"}</h1>
        <button onClick={() => setLocale(isFa ? "en" : "fa")}>
          {isFa ? "English" : "فارسی"}
        </button>
        <p>Locale: {settings.locale} &middot; Direction: {settings.direction} &middot; Digits: {settings.digits}</p>
      </header>
      <section>
        <BaabFormField label={isFa ? "نام و نام‌خانوادگی" : "Full name"} fullWidth>
          <BaabTextField placeholder={isFa ? "نام را وارد کنید" : "Enter your name"} fullWidth />
        </BaabFormField>
        <BaabFormField label={isFa ? "مبلغ" : "Amount"} fullWidth>
          <BaabNumberField value={amount} onChange={setAmount} fullWidth />
        </BaabFormField>
        <BaabFormField label={isFa ? "شهر" : "City"} fullWidth>
          <BaabSelect
            value={city}
            onChange={setCity}
            options={[
              { label: isFa ? "تهران" : "Tehran", value: "tehran" },
              { label: isFa ? "مشهد" : "Mashhad", value: "mashhad" },
              { label: isFa ? "اصفهان" : "Isfahan", value: "isfahan" },
            ]}
            fullWidth
          />
        </BaabFormField>
        <div>
          <BaabCheckbox label={isFa ? "موافقت من می‌کنم" : "I agree to terms"} checked={checked} onChange={setChecked} />
          <BaabSwitch label={isFa ? "فعال" : "Active"} checked={switchOn} onChange={setSwitchOn} />
        </div>
        <BaabRadioGroup
          options={[
            { label: isFa ? "بله" : "Yes", value: "yes" },
            { label: isFa ? "خیر" : "No", value: "no" },
          ]}
        />
      </section>
      <section>
        <h2>{isFa ? "ارقام" : "Digits"}</h2>
        <p>{formatDigits(1234567890, settings.locale === "fa" ? "fa" : "en")}</p>
      </section>
      <footer>
        <BaabButton>{isFa ? "ارسال" : "Submit"}</BaabButton>
      </footer>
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
