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

## Completed task

### BAABUI-002 — Enforce BAAB-owned public API and isolate MUI
**Status:** COMPLETE — merged into master.
**PR:** https://github.com/baabiran/baab-ui/pull/8
**Merge commit:** `493110482632f00b1969b41ceb33224a0f6aa99f`
**Verification:** CI run #127 passed; GitHub Pages deployment run #7 passed.
**Delivered:** BAAB-owned public contracts, private MUI adapters, MUI boundary gate, clean consumer fixture and automated Chromium coverage.

## Active task

### BAABUI-003 — Product component inventory and CMS implementation plan
**Status:** COMPLETE — inventory and implementation sequence approved by the owner; PR #9 merged.
**Branch:** `feat/baabui-003-component-inventory-cms-scope` (merged through PR #9)
**Priority:** P1/P2
**Target repository:** baabiran/baab-ui
**Roadmap:** P2.5 and P3.5 in `docs/BAAB-UI-ROADMAP.md`

#### Objective
تبدیل ماتریس محصولات به یک backlog اجرایی دقیق؛ تفکیک کامپوننت‌های موجود، ناقص، فاقد پیاده‌سازی و نیازمند تأیید؛ سپس تعیین ترتیب توسعه قابلیت‌های CMS بدون افزودن وابستگی سنگین یا تجاریِ بررسی‌نشده.

#### Stage 003-A — Inventory and scope (COMPLETE)
- تطبیق نیازهای BAAB ONE، Pharmacy Platform و CMS با کد و Component Status.
- تفکیک «source موجود» از «رفتار تست‌شده» و «release-ready».
- تعیین شکاف‌های P0/P1 و قابلیت‌های تخصصی CMS.
- تعریف قرارداد سطح بالا، entry point، تست و دمو برای هر قابلیت.
- ثبت ترتیب توسعه و وابستگی‌ها؛ هنوز موتورهای ثالث یا Pro/Premium انتخاب/اضافه نشوند.

#### Proposed implementation sequence
1. **Media and files:** asset browser/media picker, image/video preview, upload/list states; crop/focal point only after confirming CMS workflow.
2. **Rich Text Editor:** BAAB-owned value/commands/extensions, Persian/RTL, paste sanitization and safe media insertion.
3. **Charts:** accessible data contract, responsive container, optional engine entry point.
4. **Kanban:** board/column/card primitives, keyboard move actions and drag/drop adapter.
5. **Scheduler:** month/week/day/agenda, time-zone and Jalali/Gregorian contracts.
6. **Page Builder primitives:** block registry, canvas, navigator, inspector, viewport preview, reorder and undo/redo.

#### Architecture constraints
- Core remains product-agnostic; no CMS persistence, page schema engine, task rules, calendar business rules or permissions in Core.
- Heavy engines must be optional entry points/dependencies; importing the core entry point must not load them.
- Public props, values, events and callbacks remain BAAB-owned; no MUI types or APIs.
- Evaluate dependency maintenance, bundle impact, accessibility, RTL/Jalali support and license before selection.
- No MUI X Pro/Premium or other commercial feature without a valid license and explicit owner approval.
- Keep the existing green brand tokens and Persian-first defaults; no CSS hacks.

#### Acceptance criteria for Stage 003-A
- Product-to-component traceability is documented.
- Every gap is classified as missing, partial, implemented-unverified or verified.
- Duplicate/overlapping components and Core-vs-product boundaries are resolved.
- Each specialist component has a scoped API/behavior outline, dependency strategy and test/demo plan.
- Implementation is split into reviewable follow-up tasks; no claim of implementation completion is made from documentation alone.

#### Safety and delivery
- Work on this branch and open a PR to master; do not push directly to master or auto-merge.
- Do not change the live Playground during this inventory stage.
- Run relevant repository checks after documentation changes.
- Wait for owner review before merging or starting the next implementation branch.

## Completed implementation tasks

### BAABUI-003-B — Media library and asset browser primitives
**Status:** MERGED — PR #10; merge commit `f710d98b1ca482609c892b480db4ac6b5116abaa`.
**Delivered:** `BaabAssetBrowser`, `BaabMediaPicker`, `BaabMediaPreview`, public exports, tests and Playground demo.
**Boundaries:** asset metadata and storage/upload/authorization/persistence remain consumer-owned; crop/focal-point editing remains deferred.
**Validation:** CI run #147 passed. Browser acceptance remains an owner task.

### BAABUI-003-C — Rich Text Editor foundation
**Status:** IMPLEMENTED ON BRANCH — CI green (run #173); awaiting owner review.
**Branch:** `feat/baabui-003-c-rich-text-editor`
**Delivered:** `BaabRichTextEditor`, controlled/uncontrolled HTML contract, formatting toolbar, heading/list/blockquote/link/table actions, undo/redo, extension API, safe media insertion callback, allowlist HTML sanitizer, tests, Playground demo and documentation.
**Boundaries:** no persistence, publishing, permissions, media upload/storage or server-side content trust. Consumer backend must validate/sanitize before storage/rendering.
**Dependency decision:** no new runtime dependency; keep the BAAB API replaceable.
**Remaining:** CI run #173 passed all checks; owner review, then browser/accessibility acceptance after deployment. PR #12: https://github.com/baabiran/baab-ui/pull/12.

## Next tasks
- **BAABUI-003-D — Charts.**
- **BAABUI-003-E — Kanban.**
- **BAABUI-003-F — Scheduler.**
- **BAABUI-003-G — Page Builder primitives.**
- **BAABUI-004 — Persian/English locale, digits, calendar and RTL/LTR consistency.**
- **BAABUI-005 — Browser E2E and accessibility verification.**
- **BAABUI-006 — Developer documentation and independent consumer examples.**
- **BAABUI-007 — Package, release and dependency/license gates.**
- **BAABUI-008 — BAAB Dashboard Shell.**

Stage 003-A was approved and merged in PR #9. Stage 003-B was merged in PR #10. Stage 003-C is now the active implementation branch; do not start 003-D until owner acceptance.