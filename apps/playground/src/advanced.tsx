import React from "react";
import {
  useBaab, BaabCard, BaabAutocomplete, BaabFileUpload, BaabFileList, BaabStepper, BaabAccordion, BaabButton, type BaabFileItem,
} from "@baab/ui-core";
import { BaabTimePicker, BaabDateRangePicker } from "@baab/ui-core/date-picker";
import { BaabTreeView } from "@baab/ui-core/tree-view";

export function Advanced() {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [files, setFiles] = React.useState<BaabFileItem[]>([]);
  const [step, setStep] = React.useState(0);
  const steps = [fa ? "اطلاعات" : "Details", fa ? "مدارک" : "Documents", fa ? "تأیید" : "Confirm"];

  return (
    <BaabCard title={fa ? "ابزارهای پیشرفته" : "Advanced"}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <BaabStepper activeStep={step} steps={steps.map((label) => ({ label }))} />
        <BaabButton style={{ alignSelf: "flex-start" }} onClick={() => setStep((s) => (s + 1) % 4)}>
          {fa ? "مرحله بعد" : "Next step"}
        </BaabButton>
        <BaabAutocomplete label={fa ? "استان" : "Province"} options={[
          { value: 1, label: fa ? "تهران" : "Tehran" }, { value: 2, label: fa ? "کرمان" : "Kerman" }, { value: 3, label: fa ? "یزد" : "Yazd" },
        ]} />
        <BaabTimePicker label={fa ? "ساعت شیفت" : "Shift time"} />
        <BaabDateRangePicker />
        <BaabFileUpload multiple maxSize={2 * 1024 * 1024} accept=".pdf,image/*"
          onFiles={(list) => setFiles((prev) => [...prev, ...list.map((f) => ({ id: `${f.name}-${Date.now()}`, name: f.name, size: f.size }))])} />
        <BaabFileList files={files} onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))} />
        <BaabTreeView aria-label={fa ? "پوشه‌ها" : "Folders"} defaultExpanded={["docs"]} items={[
          { id: "docs", label: fa ? "اسناد" : "Documents", children: [{ id: "contracts", label: fa ? "قراردادها" : "Contracts" }] },
        ]} />
        <BaabAccordion items={[
          { key: "a", title: fa ? "تنظیمات عمومی" : "General", content: fa ? "متن تنظیمات" : "Settings text" },
          { key: "b", title: fa ? "امنیت" : "Security", content: fa ? "متن امنیت" : "Security text" },
        ]} />
      </div>
    </BaabCard>
  );
}
