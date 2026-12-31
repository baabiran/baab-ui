import React from "react";
import ReactDOM from "react-dom/client";
import "@baab/ui-core/fonts.css";
import { BaabLayout, BaabCard, BaabDialog, BaabList, BaabTable, BaabBadge, BaabChip, BaabAvatar, BaabTooltip, BaabLoading } from "@baab/ui-core";
import { BAABProvider, useBaab, BaabButton, BaabTextField, BaabSelect, BaabCheckbox, BaabRadioGroup, BaabSwitch, BaabFormField, BaabNumberField, formatDigits } from "@baab/ui-core";

function Demo() {
  const { settings, setLocale } = useBaab();
  const [checked, setChecked] = React.useState(false);
  const [amount, setAmount] = React.useState("12345");
  const [open, setOpen] = React.useState(false);
  const fa = settings.locale === "fa";
  return (
    <BaabLayout
      title="BAAB UI"
      drawer={<BaabList items={[
        { key: 1, primary: fa ? "داشبورد" : "Dashboard", selected: true, onClick: () => {} },
        { key: 2, primary: fa ? "محصولات" : "Products", onClick: () => {} },
      ]} />}
      actions={<BaabBadge badgeContent={5} color="secondary"><BaabAvatar>{fa ? "ب" : "B"}</BaabAvatar></BaabBadge>}
    >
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
      <BaabCard title={fa ? "فروش" : "Sales"} sx={{ my: 2 }} actions={<BaabButton onClick={() => setOpen(true)}>{fa ? "جزئیات" : "Details"}</BaabButton>}>
        <BaabTooltip title={fa ? "راهنما" : "Help"}><span><BaabChip label={fa ? "جدید" : "New"} /></span></BaabTooltip>
        <BaabTable
          pageSize={2}
          rows={[{ id: 1, name: fa ? "کالای اول" : "Item one", price: 1200 }, { id: 2, name: fa ? "کالای دوم" : "Item two", price: 800 }, { id: 3, name: fa ? "کالای سوم" : "Item three", price: 450 }]}
          getRowKey={(r) => r.id}
          columns={[{ key: "name", label: fa ? "نام" : "Name" }, { key: "price", label: fa ? "قیمت" : "Price" }]}
        />
        <BaabLoading size={20} />
      </BaabCard>
      <BaabDialog open={open} onClose={() => setOpen(false)} title={fa ? "جزئیات" : "Details"} actions={<BaabButton onClick={() => setOpen(false)}>{fa ? "بستن" : "Close"}</BaabButton>}>
        {fa ? "این یک گفت‌وگوی نمونه است." : "This is a sample dialog."}
      </BaabDialog>
    </BaabLayout>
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
