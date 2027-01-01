import React from "react";
import { Workflows } from "./workflows";
import { MediaLibraryDemo } from "./MediaLibraryDemo";
import { RichTextEditorDemo } from "./RichTextEditorDemo";
import { Advanced } from "./advanced";
import ReactDOM from "react-dom/client";
import "@baab/ui-core/fonts.css";
import { BaabDatePicker } from "@baab/ui-core/date-picker";
import { BaabDataGrid } from "@baab/ui-core/data-grid";
import { BaabBanner, BaabChatMessage } from "@baab/ui-core";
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
      <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 16 }}>
      <BaabBanner title={fa ? "خوش آمدید" : "Welcome"}>{fa ? "این نسخه آزمایشی است." : "This is a preview."}</BaabBanner>
      <h1>{settings.locale === "fa" ? "پلی‌گراند BAAB UI" : "BAAB UI Playground"}</h1>
      <button style={{ alignSelf: "flex-start" }} onClick={() => setLocale(settings.locale === "fa" ? "en" : "fa")}>
        {settings.locale === "fa" ? "English" : "فارسی"}
      </button>
      <p>Locale: {settings.locale} / Direction: {settings.direction}</p>
      <BaabTextField label={settings.locale === "fa" ? "نام" : "Name"} fullWidth />
      <BaabTextField label={settings.locale === "fa" ? "نام خانوادگی" : "Last name"} fullWidth />
      <BaabNumberField label={settings.locale === "fa" ? "مبلغ" : "Amount"} value={amount} onChange={setAmount} fullWidth />
      <BaabSelect label={settings.locale === "fa" ? "شهر" : "City"} options={[{label:"تهران",value:"tehran"},{label:"مشهد",value:"mashhad"}]} fullWidth />
      <BaabDatePicker label={fa ? "تاریخ" : "Date"} />
      <BaabCheckbox label={settings.locale === "fa" ? "تایید" : "Agree"} checked={checked} onChange={setChecked} />
      <BaabRadioGroup options={[{label: settings.locale === "fa" ? "بله" : "Yes", value:"yes"},{label: settings.locale === "fa" ? "خیر" : "No", value:"no"}]} />
      <BaabSwitch label={settings.locale === "fa" ? "فعال" : "Active"} />
      <p>{formatDigits(1234567890, settings.locale === "fa" ? "fa" : "en")}</p>
      <BaabButton style={{ alignSelf: "flex-start" }}>{settings.locale === "fa" ? "ارسال" : "Submit"}</BaabButton>
      <BaabCard title={fa ? "فروش" : "Sales"} style={{ marginBlock: 16 }} actions={<BaabButton onClick={() => setOpen(true)}>{fa ? "جزئیات" : "Details"}</BaabButton>}>
        <BaabTooltip title={fa ? "راهنما" : "Help"}><span><BaabChip label={fa ? "جدید" : "New"} /></span></BaabTooltip>
        <BaabTable
          pageSize={2}
          rows={[{ id: 1, name: fa ? "کالای اول" : "Item one", price: 1200 }, { id: 2, name: fa ? "کالای دوم" : "Item two", price: 800 }, { id: 3, name: fa ? "کالای سوم" : "Item three", price: 450 }]}
          getRowKey={(r) => r.id}
          columns={[{ key: "name", label: fa ? "نام" : "Name" }, { key: "price", label: fa ? "قیمت" : "Price" }]}
        />
        <BaabLoading size={20} />
      </BaabCard>
      <Workflows />
      <MediaLibraryDemo fa={fa} />
      <RichTextEditorDemo fa={fa} />
      <Advanced />
      <BaabDataGrid
        rows={[{ id: 1, name: fa ? "علی" : "Ali", score: 18 }, { id: 2, name: fa ? "سارا" : "Sara", score: 20 }]}
        columns={[{ field: "name", headerName: fa ? "نام" : "Name", flex: 1 }, { field: "score", headerName: fa ? "امتیاز" : "Score", type: "number", flex: 1 }]}
      />
      <div>
        <BaabChatMessage author={fa ? "سارا" : "Sara"} time={fa ? "۱۰:۳۰" : "10:30"}>{fa ? "سلام، گزارش آماده است؟" : "Hi, is the report ready?"}</BaabChatMessage>
        <BaabChatMessage own time={fa ? "۱۰:۳۲" : "10:32"}>{fa ? "بله، فرستادم." : "Yes, sent."}</BaabChatMessage>
      </div>
      </div>
      <BaabDialog open={open} onClose={() => setOpen(false)} title={fa ? "جزئیات" : "Details"} actions={<BaabButton onClick={() => setOpen(false)}>{fa ? "بستن" : "Close"}</BaabButton>}>
        {fa ? "این یک گفت‌وگوی نمونه است." : "This is a sample dialog."}
      </BaabDialog>
    </BaabLayout>
  );
}

function App() {
  return <BAABProvider locale="fa"><Demo /></BAABProvider>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
