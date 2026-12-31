import React from "react";
import {
  useBaab, BaabCard, BaabButton, BaabTextField, BaabTextarea, BaabForm, BaabTabs, BaabMenu, BaabSearchField,
  BaabPagination, BaabProgress, BaabSnackbar, BaabTable,
} from "@baab/ui-core";

export function Workflows() {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [message, setMessage] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<(string | number)[]>([]);
  const users = [
    { id: 1, name: fa ? "علی رضایی" : "Ali Rezaei" },
    { id: 2, name: fa ? "سارا احمدی" : "Sara Ahmadi" },
  ].filter((u) => u.name.includes(query));

  return (
    <BaabCard title={fa ? "گردش‌کارها" : "Workflows"}>
      <BaabTabs
        aria-label={fa ? "بخش‌ها" : "Sections"}
        items={[
          {
            value: "users",
            label: fa ? "کاربران" : "Users",
            content: (
              <>
                <BaabSearchField fullWidth onSearch={setQuery} />
                <BaabTable rows={users} getRowKey={(u) => u.id} columns={[{ key: "name", label: fa ? "نام" : "Name" }]}
                  selectedKeys={selected} onSelectionChange={setSelected} />
                <BaabPagination count={5} page={page} onChange={setPage} />
                <BaabMenu label={fa ? "عملیات" : "Actions"} items={[
                  { key: "x", label: fa ? "خروجی گرفتن" : "Export", onClick: () => setMessage(fa ? "انجام شد" : "Done") },
                ]} />
              </>
            ),
          },
          {
            value: "contact",
            label: fa ? "تماس" : "Contact",
            content: (
              <BaabForm onSubmit={(v) => setMessage(`${v.phone ?? ""} ✓`)}>
                <BaabTextField name="phone" label={fa ? "تلفن" : "Phone"} />
                <BaabTextarea name="note" label={fa ? "پیام" : "Message"} />
                <BaabButton type="submit">{fa ? "ثبت" : "Send"}</BaabButton>
              </BaabForm>
            ),
          },
        ]}
      />
      <BaabProgress value={60} label={fa ? "بارگذاری فایل" : "Upload"} />
      <BaabSnackbar open={Boolean(message)} message={message} severity="success" onClose={() => setMessage("")} />
    </BaabCard>
  );
}
