# BAAB UI — Task Queue

## Queue rules
- فقط task با وضعیت `READY` قابل اجراست؛ هر بار یک task.
- هر task روی branch مستقل اجرا و از طریق PR به `master` پیشنهاد شود.
- روی `master` مستقیماً تغییر ندهید و هیچ PR را خودکار merge نکنید.
- پس از هر تغییر، تست‌های مرتبط و سپس تست‌های کامل پروژه اجرا شوند.
- پس از موفقیت تست‌ها، commit و push انجام شود؛ گزارش دقیق در همین مخزن ثبت شود.
- تست مرورگر توسط مالک پروژه، پس از بررسی PR و تأیید او انجام می‌شود؛ dev server فقط در صورت نیاز و با درخواست مالک اجرا شود.

## Completed / partially completed history

### BAABUI-001 — Stabilize Persian-first controls and publish Playground
**Status:** PARTIALLY COMPLETE — do not rerun as a whole.

**Verified delivered:**
- Playground تک‌صفحه‌ای روی GitHub Pages منتشر شده است: https://baabiran.github.io/baab-ui/
- اصلاح ورودی ارقام فارسی در فیلدهای نام و نام خانوادگی ادغام شده است.
- اصلاحات Checkbox/Switch و رفتارهای فرم که در PRهای قبلی تأیید شده‌اند حفظ شده‌اند.
- CI و GitHub Pages deployment برای آخرین commit رنگ برند سبز موفق بوده‌اند.

**Remaining from the original scope:**
- تکمیل تست‌های رفتاری خارج از پوشش فعلی و مرورگر/accessibility verification.
- مرورگر و accessibility verification؛ این مرحله با مالک پروژه و پس از تأیید PR انجام می‌شود.
- تطبیق کامل Component Status و مستندات با کد واقعی.

این موارد نباید با اجرای مجدد BAABUI-001 انجام شوند؛ آن‌ها به taskهای مستقل و محدودتر منتقل شده‌اند.

### AUTO-001 — Zero-cost unattended task runner
**Status:** BLOCKED.
هیچ runner بدون‌نظارت Kilo فعال نیست. تا وقتی مسیر کاملاً رایگان و غیرتعاملی اثبات نشده، workflow اجرایی اضافه نکنید و هیچ سرویس/مدل پولی را فعال نکنید.

## Active task

### BAABUI-002 — Enforce BAAB-owned public API and isolate MUI
**Status:** IN PROGRESS — implementation submitted in PR #8.
**Branch:** `refactor/baabui-002-public-api-boundary`
**PR:** https://github.com/baabiran/baab-ui/pull/8
**Priority:** P0
**Target repository:** baabiran/baab-ui
**Roadmap:** P3 in `docs/BAAB-UI-ROADMAP.md`

#### Objective
مصرف‌کننده BAAB UI باید فقط API متعلق به BAAB را ببیند. MUI/MUI X در نسخه 1.0 می‌توانند موتور داخلی باشند، اما نباید در public API، declarationها، Playground یا نیازمندی نصب مصرف‌کننده نشت کنند.

#### Implementation progress (PR #8)
- قراردادهای props متعلق به BAAB برای Button, TextField, Card, Dialog, Form, Display, List, Banner, Pagination, Date/Time Picker و DataGrid تعریف شدند؛ TreeView و سایر کامپوننت‌های دارای قرارداد مستقل حفظ شدند.
- importهای MUI Material به exportهای صریح allowlist‌شده محدود شدند؛ importهای MUI X به فایل‌های خصوصی `adapters/mui/*` منتقل شدند.
- MUI و Emotion از `peerDependencies` حذف و به dependency داخلی runtime منتقل شدند؛ React همچنان peer dependency است.
- قرارداد عمومی Theme دیگر نوع MUI را افشا نمی‌کند؛ Playground از `sx` استفاده نمی‌کند و ورودی جستجو نیز رقم‌ها را مطابق locale نگه می‌دارد.
- CI شامل source scan، declaration scan، بررسی peer dependency و نصب/typecheck یک consumer مستقل شده است.
- CI کامل روی head `136581513e81c6d3b09b2014f258ee10f54953d7` موفق شد.
- تست Chromium در یک static preview محلی با مسیر استقرار `/baab-ui/pr-8/` اجرا شد؛ تعامل‌های نام، checkbox، تغییر زبان، جهت RTL/LTR و Dialog موفق بودند.
- برای جلوگیری از برداشت اشتباه از screenshot تمام‌صفحه، موقعیت AppBar پس از بازگشت به بالای صفحه در هر دو locale نیز assert شد و تست موفق بود.
- تصاویر فارسی و انگلیسی به‌صورت artifact در run شماره `53144366469` ذخیره شدند.
- استقرار Pages از شاخه feature پیش از شروع job انتشار رد شد؛ build نسخه تولید و PR هر دو موفق بودند و هیچ deployment جدیدی روی سایت اصلی انجام نشد. Preview عمومی هنوز در دسترس نیست.

#### Required work
1. Audit تمام public exports، package entry points، public types و declarationهای تولیدشده.
2. فهرست‌کردن تمام importهای مستقیم `@mui/*` و تفکیک آن‌ها به private adapter مجاز یا import غیرمجاز.
3. انتقال importهای غیرمجاز کامپوننت‌ها به private adapterهای allowlisted؛ بدون بازنویسی غیرضروری کامپوننت‌هایی که از قبل مرز درستی دارند.
4. حذف هرگونه MUI type/prop/event/callback از public API و تعریف قرارداد BAAB-owned معادل.
5. حذف `sx`، `InputProps` و سایر APIهای اختصاصی MUI از Playground و مثال‌های عمومی و جایگزینی با API عمومی BAAB.
6. اصلاح package dependencies تا مصرف‌کننده مجبور به نصب یا معرفی MUI به‌عنوان peer dependency نباشد؛ dependency داخلی adapter را BAAB UI مدیریت کند.
7. افزودن تست‌های CI برای source scan، declaration scan، Playground scan و یک clean consumer fixture.
8. allowlist باید محدود، مستند و قابل بازبینی باشد؛ تست نباید import خصوصی مجاز adapter را به‌اشتباه ممنوع کند.
9. مستندکردن یافته‌ها و نتیجه در `docs/COMPONENT-STATUS.md` و گزارش task.

#### Acceptance criteria
- هیچ MUI symbol/type/prop در declaration یا API عمومی منتشرشده وجود نداشته باشد.
- فقط فایل‌های private adapter مشخص‌شده اجازه import از `@mui/*` داشته باشند.
- Playground و مثال‌های عمومی فقط API BAAB را مصرف کنند.
- یک consumer fixture تمیز بدون نصب یا import مستقیم MUI، typecheck و build شود.
- تست MUI boundary در CI اجرا شود و در صورت نقض مرز fail کند.
- `npm run typecheck`, `npm test`, `npm run build` و `npm run build -w baab-ui-playground` موفق باشند.
- هیچ MUI X Pro/Premium یا وابستگی نیازمند مجوز تجاری اضافه نشود.
- نتیجه واقعی، محدودیت‌ها، commit SHA و PR در گزارش ثبت شوند.

#### Safety and delivery
- branch مستقل بسازید و PR به master باز کنید؛ مستقیم روی master ننویسید.
- پیش از تغییر، وضعیت فعلی و تست‌های موجود را بررسی کنید.
- از CSS hack و تغییرات خارج از محدوده خودداری کنید.
- پس از تست موفق commit و push کنید؛ merge فقط پس از تأیید مالک.
- تست خودکار Chromium در CI اجرا شده است؛ تست دستی در مرورگر مالک و بررسی کامل accessibility همچنان باقی است.

## Next tasks (not yet READY)
- **BAABUI-003 — Component inventory and CMS specialist component implementation (P3.5).**
- **BAABUI-004 — Persian/English locale, digits, calendar and RTL/LTR consistency (P4).**
- **BAABUI-005 — Browser E2E and accessibility verification (P5).**
- **BAABUI-006 — Developer documentation and independent consumer examples (P6).**
- **BAABUI-007 — Package, release and dependency/license gates (P7–P8).**
- **BAABUI-008 — BAAB Dashboard Shell (P10; after Core 1.0 release gates).**

Do not start the next task until the current task's PR is reviewed and approved by the owner.
