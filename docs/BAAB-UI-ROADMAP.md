# BAAB UI — نقشه راه تکمیل پروژه

> سند اجرایی مرجع برای تکمیل کتابخانه مستقل BAAB UI  
> مرجع راهبردی: `BAAB_IRAN_MASTER_PLAN.md` در مخزن `baabiran/baabiran-master-plan`  
> مخزن اجرا: `baabiran/baab-ui`

## تصمیم معماری نسخه‌های 1.0 و 2.0 (تأیید مالک محصول)

تصمیم قطعی: **نسخه 1.0 با MUI به‌عنوان موتور داخلی و خصوصی منتشر می‌شود؛ نسخه 2.0 با هدف حذف کامل وابستگی اجرایی و توسعه‌ای به MUI برنامه‌ریزی می‌شود.**

### قرارداد نسخه 1.0
- MUI و MUI X فقط جزئیات پیاده‌سازی داخلی BAAB UI هستند؛ مصرف‌کننده نباید آن‌ها را نصب، import یا بشناسد.
- هیچ نوع، prop، event، callback، namespace یا قرارداد اختصاصی MUI نباید از API عمومی یا declarationهای منتشرشده نشت کند.
- تمام importهای MUI باید پشت adapter خصوصی و allowlist‌شده باشند؛ کامپوننت‌ها مستقیماً MUI/MUI X را import نمی‌کنند.
- وابستگی‌های runtime لازم برای adapter باید توسط Package مدیریت شوند، نه به‌عنوان peer dependency اجباری مصرف‌کننده.
- تست‌های مرزی MUI در CI اجباری‌اند.
- هدف نسخه 1.0 حذف کامل MUI از runtime نیست؛ هدف، استقلال کامل تجربه و قرارداد عمومی مصرف‌کننده است.

### مسیر نسخه 2.0
- حذف کامل MUI و MUI X از dependencies، source، build و runtime.
- جایگزینی تدریجی adapter و پیاده‌سازی داخلی اجزا با راهکارهای مستقل BAAB.
- حفظ سازگاری API عمومی نسخه 1 تا حد امکان؛ هر تغییر ناسازگار باید از مسیر deprecation و migration مستند عبور کند.
- نسخه 2.0 یک مرحله معماری مستقل پس از انتشار و تثبیت نسخه 1.0 است و نباید انتشار 1.0 را به تأخیر بیندازد.

## 1. هدف و تعریف تکمیل پروژه

BAAB UI یک کتابخانه عمومی و مستقل React + TypeScript است که در مرحله فعلی از MUI Core و بسته‌های مجاز MUI X Community به‌عنوان زیرساخت استفاده می‌کند. BAAB UI نباید Fork یا پوسته‌ای با API وابسته به MUI باقی بماند؛ هویت، قراردادها، نام‌گذاری، تنظیمات و تجربه توسعه‌دهنده باید متعلق به BAAB باشد.

هدف نسخه پایدار اولیه (Core 1.0):

- نصب و استفاده مستقل در هر پروژه React، بدون نیاز به Backend یا سرویس BAAB IRAN.
- پشتیبانی استاندارد و قابل اتکای فارسی/انگلیسی، RTL/LTR، ارقام فارسی/لاتین و تقویم شمسی/میلادی.
- ارائه کامپوننت‌های عمومی و ضروری با API مستند و BAAB-owned.
- رفتار پایدار، قابل تست و دسترس‌پذیر در مرورگر.
- انتشار قابل تکرار Package، مستندات نصب و راهنمای مهاجرت/ارتقا.
- رعایت کامل مجوز MUI و تمام وابستگی‌ها و Assetها.

تکمیل Core به معنی تکمیل همه محصولات آینده نیست. Templateهای تجاری محصولی مستقل از Core هستند و Marketplace در محدوده نسخه اولیه قرار ندارد.

## 2. وضعیت فازهای انجام‌شده

طبق اعلام مالک پروژه، فازهای زیر انجام شده‌اند:

- [x] P0 — Foundation و زیرساخت اولیه
- [x] P1 — توسعه مجموعه کامپوننت‌های اولویت‌دار
- [x] P2 — تکمیل مجموعه کامپوننت‌های برنامه‌ریزی‌شده این مرحله

این علامت‌ها وضعیت اعلام‌شده فازها را ثبت می‌کنند و جایگزین تأیید نهایی کیفیت، مرورگر، دسترس‌پذیری یا انتشار نیستند. اگر در بررسی نهایی نقصی کشف شود، باید به‌عنوان اصلاح همان فاز ثبت شود، نه اینکه فاز انجام‌شده دوباره از ابتدا تعریف شود.

## 3. اصول غیرقابل‌تغییر

1. پیش‌فرض زبان فارسی: `fa`، جهت RTL، ارقام فارسی و تقویم شمسی.
2. زبان انگلیسی: `en`، جهت LTR، ارقام لاتین و تقویم میلادی.
3. تغییر زبان باید تمام اجزای وابسته را هماهنگ تغییر دهد؛ نه فقط متن‌ها.
4. استفاده‌کننده نباید برای قابلیت‌های پایه مجبور به import مستقیم MUI شود.
5. MUI فقط جزئیات پیاده‌سازی داخلی/Adapter است؛ API عمومی باید متعلق به BAAB باشد.
6. هیچ CSS hack یا راه‌حل موردی برای رفع مشکل یک کامپوننت پذیرفته نیست؛ اصلاح باید در معماری، token، theme یا adapter درست انجام شود.
7. از MUI X Community و وابستگی‌هایی استفاده شود که مجوز آن‌ها بررسی و ثبت شده است. Pro/Premium بدون مجوز معتبر ممنوع است.
8. کتابخانه از BAAB CMS، BAAB ONE، Backend، BaaS و زیرساخت اختصاصی BAAB IRAN مستقل می‌ماند.
9. پروژه‌های Vue/Quasar فعلی برای استفاده از BAAB UI بازنویسی نمی‌شوند؛ Adoption آن‌ها فقط در صورت تصمیم مستقل و توجیه فنی انجام می‌شود.
10. هر تغییر باید تست شود؛ تغییرات کدنویسی پس از تست موفق Commit و Push شوند و پیش از تأیید کاربر، تست مرورگر توسط کاربر اجباری نشود.

## 4. فازهای باقی‌مانده

### P2.5 — ممیزی نیاز محصولات و تثبیت دامنه 1.0 (مبنای اجرای همه فازها)

**هدف:** هیچ کامپوننت ضروری برای محصولات فعلی و برنامه‌ریزی‌شده BAAB از قلم نیفتد.

- [x] بررسی نقشه راه اصلی BAAB IRAN و وضعیت مخازن Website، BAAB ONE و Pharmacy Platform.
- [x] ثبت ماتریس نیاز محصولات و کامپوننت‌ها در `docs/PRODUCT-COMPONENT-MATRIX.md`.
- [x] افزودن Rich Text Editor، Charts، Kanban و Scheduler به محدوده نسخه 1.0 برای نیازهای CMS.
- [ ] بازبینی ماتریس در Playground و تأیید دامنه هر کامپوننت پیش از پیاده‌سازی تخصصی.
- [ ] تفکیک source موجود از رفتار تست‌شده و release-ready در `docs/COMPONENT-STATUS.md`.
- [ ] تصویب ترتیب توسعه مرحله‌ای 003-A تا 003-G و مرزبندی Core در برابر منطق محصول.
- [ ] ثبت وضعیت واقعی هر کامپوننت در `docs/COMPONENT-STATUS.md`؛ وجود فایل به معنی تکمیل یا تأیید نیست.

**قاعده مرزبندی:** محصولات فعلی Vue/Quasar برای مصرف BAAB UI بازنویسی نمی‌شوند؛ نیازهای آن‌ها فقط ورودی طراحی کتابخانه React هستند. منطق تجاری CMS/ERP/Pharmacy نیز در Core قرار نمی‌گیرد.

**معیار پذیرش:** تمام P0/P1 و چهار کامپوننت تخصصی CMS در ماتریس 1.0 پوشش داده شده باشند؛ موارد خارج از Core صریح باشند.



### P3 — استقلال API عمومی از MUI (با حفظ موتور داخلی MUI در نسخه 1.0)

**هدف:** مصرف‌کننده BAAB UI فقط با API و قراردادهای BAAB کار کند؛ MUI در نسخه 1.0 صرفاً موتور داخلی و خصوصی باقی می‌ماند.

کارها:

- [ ] ممیزی تمام exportهای عمومی و ورودی‌های package.
- [ ] حذف کامل نشت typeها، propها، eventها و callbackهای MUI از API و declarationهای عمومی؛ تمام قراردادها BAAB-owned باشند.
- [ ] انتقال MUI و MUI X به پیاده‌سازی داخلی قابل جایگزینی؛ مصرف‌کننده نباید MUI را نصب، import یا بشناسد.
- [ ] حذف APIهای اختصاصی MUI مانند `sx` و `InputProps` از Playground و مثال‌های عمومی و تعریف APIهای BAAB جایگزین.
- [ ] تعریف type، prop، event، value و callbackهای اختصاصی BAAB برای کامپوننت‌ها.
- [ ] تعریف الگوی یکپارچه برای size، variant، color، disabled، loading، error و سایر رفتارهای مشترک.
- [ ] تثبیت قرارداد BAABProvider و تنظیمات locale، direction، digits، calendar و theme.
- [ ] محدودکردن importهای MUI به allowlist مشخص در private adapter؛ هیچ کامپوننت عمومی مستقیماً MUI X را import نکند.
- [ ] افزودن تست‌های خودکار MUI boundary شامل source scan، declaration scan، consumer fixture و Playground scan؛ شکست هر کنترل باید CI را fail کند.
- [ ] حذف MUI از `peerDependencies` مصرف‌کننده؛ اگر Adapter داخلی هنوز به MUI نیاز دارد، dependency runtime باید توسط خود Package مدیریت شود.
- [ ] بررسی سازگاری تمام کامپوننت‌ها با React 19 و TypeScript.
- [ ] تعریف سیاست deprecation و تغییرات ناسازگار API.
- [ ] تعیین export pathهای عمومی و پایدار و جلوگیری از export ناخواسته فایل‌های داخلی.
- [ ] بررسی tree-shaking و امکان import کامپوننت‌ها بدون تحمیل وابستگی غیرضروری.

**معیار پذیرش:**

- یک پروژه مصرف‌کننده مستقل بدون نصب/import/type/prop مستقیم MUI بتواند کامپوننت‌ها را استفاده، typecheck و build کند.
- فایل‌های declaration عمومی هیچ نماد یا مسیر `@mui/*` نداشته باشند.
- فقط private adapterهای allowlist‌شده مجاز به import MUI باشند و تست مرز در CI اجباری باشد.
- typecheck و build تمام packageها موفق باشد.
- API عمومی و exportها مستند و دارای تست باشند.
- وابستگی‌های داخلی و عمومی به‌وضوح از هم جدا باشند؛ حذف کامل runtime MUI جزو معیار پذیرش 1.0 نیست.

### P3.5 — تکمیل مجموعه کامپوننت‌های 1.0 و CMS

**هدف:** توسعه تمام کامپوننت‌های مصوب ماتریس محصولات، نه توقف در مجموعه فعلی P0/P1/P2.

- [ ] تکمیل شکاف‌های P0/P1 موجود: کنترل‌های فرم، layout/navigation، data display، فایل/رسانه، AI conversation و حالت‌های استاندارد.
- [ ] پیاده‌سازی Rich Text Editor با API و extension contract مستقل، paste sanitization، RTL/LTR و پشتیبانی متن فارسی.
- [ ] پیاده‌سازی Charts با API داده BAAB، accessibility و optional entry point/dependency.
- [ ] پیاده‌سازی Kanban با drag/drop، keyboard-accessible actions و قرارداد مستقل از منطق task محصول.
- [ ] پیاده‌سازی Scheduler با نماهای ماه/هفته/روز/agenda، time zone، locale و قرارداد تاریخ Jalali/Gregorian.
- [ ] پیاده‌سازی primitives موردنیاز Page Builder: block canvas/registry contract، block navigator، inspector، preview viewport، reorder و undo/redo؛ CMS runtime و persistence خارج از Core بمانند.
- [ ] برای هر کامپوننت دموهای فارسی/انگلیسی و حالت‌های تعاملی در Playground اضافه شود.
- [ ] برای dependencyهای سنگین، entry point و بارگذاری اختیاری تعریف شود تا مصرف‌کننده فقط قابلیت موردنیاز را دریافت کند.

**معیار پذیرش:** هیچ کامپوننت مصوب P0/P1 یا چهار قابلیت تخصصی CMS بدون API، دمو، مستندات و تست باقی نماند؛ وضعیت هر مورد صادقانه در Component Status ثبت شود.

### P4 — یکپارچگی رفتار و تجربه فارسی/انگلیسی

**هدف:** همه اجزای کتابخانه از یک سیستم واحد برای زبان، جهت، ارقام، تاریخ و Theme پیروی کنند.

کارها:

- [ ] ممیزی یکپارچه locale در تمام کامپوننت‌ها.
- [ ] اطمینان از فارسی‌شدن ارقام در ورودی‌ها، مقدارها، شمارنده‌ها، pagination، جدول، پیام‌ها و نمایش داده‌ها.
- [ ] اطمینان از امکان ورود و نگهداری مقدار استاندارد لاتین در ورودی‌هایی که داده ماشینی/شناسه/ایمیل/تلفن نیاز دارند؛ نمایش و ذخیره‌سازی باید سیاست روشن داشته باشد.
- [ ] بررسی تبدیل رقم فارسی/عربی/لاتین و جلوگیری از تبدیل ناخواسته داده‌های غیرعددی.
- [ ] بررسی کامل DatePicker، TimePicker و DateRangePicker با تقویم شمسی و میلادی.
- [ ] بررسی نمایش، انتخاب، مقدار داخلی، parsing، formatting و serialization تاریخ؛ تاریخ ذخیره‌شده باید قرارداد مشخص و مستقل از نمایش محلی داشته باشد.
- [ ] هماهنگی جهت آیکون‌ها، ترتیب اجزا، منوها، popupها، جدول‌ها و navigation در RTL/LTR.
- [ ] بررسی فونت Vazirmatn، وزن‌ها، fallbackها و بارگذاری محلی.
- [ ] بررسی Theme و Design Tokens در تمام کامپوننت‌ها.
- [ ] بررسی responsive behavior در عرض‌های مختلف.
- [ ] بررسی تعامل اجزای تو در تو و portalها در RTL/LTR.

**معیار پذیرش:**

- تغییر fa به en و بالعکس بدون reload، تمام رفتارهای وابسته را درست تغییر دهد.
- هیچ کامپوننتی تنظیمات locale یا direction مستقل و متناقض نداشته باشد.
- تاریخ و عدد در ورودی و نمایش و مقدار خروجی رفتار قابل پیش‌بینی داشته باشند.
- آزمون‌های رگرسیون برای fa/RTL و en/LTR سبز باشند.

### P5 — کیفیت، تست مرورگر و دسترس‌پذیری

**هدف:** عبور از وضعیت «build و unit test موفق» به کیفیت قابل اتکای محصول.

کارها:

- [ ] تکمیل تست واحد برای منطق و رفتار تمام کامپوننت‌ها، از جمله Rich Text Editor، Charts، Kanban و Scheduler.
- [ ] افزودن تست integration و browser E2E برای سناریوهای CMS authoring، ویرایش متن، نمودار، جابه‌جایی کارت Kanban و زمان‌بندی رویداد.
- [ ] اجرای تست MUI boundary در هر Pull Request و هر release؛ این تست یک gate مستقل و اجباری است.
- [ ] افزودن تست integration برای سناریوهای واقعی و ترکیب چند کامپوننت.
- [ ] تست تعامل mouse، keyboard، focus، blur، submit و selection.
- [ ] تست حالت‌های disabled، loading، error، helper، required و validation.
- [ ] تست باز و بسته‌شدن Dialog، Drawer، Menu و popupها و مدیریت focus.
- [ ] بررسی keyboard navigation و focus management.
- [ ] بررسی semantic HTML، label association و ARIA در موارد لازم.
- [ ] بررسی contrast و خوانایی.
- [ ] تست screen reader در حد ابزار و محیط قابل دسترس.
- [ ] بررسی خطاهای Console و warningهای React/MUI.
- [ ] بررسی overflow، clipping و رفتار در viewport کوچک.
- [ ] تکمیل و نگهداری `docs/BROWSER-TEST-CHECKLIST.md`.
- [ ] ثبت نقص‌های شناخته‌شده و رفع موارد blocker پیش از انتشار.

**سناریوهای مرجع مرورگر:**

1. فرم ثبت‌نام/ورود با TextField، NumberField، Select، Checkbox، RadioGroup، Switch و validation.
2. جدول مدیریتی با جستجو، فیلتر، pagination و عملیات ردیف.
3. صفحه تنظیمات با Tabs، Dialog، Drawer، Alert/Snackbar و کنترل‌های فرم.
4. فرم تاریخ/زمان با تقویم شمسی و میلادی.
5. بررسی همه سناریوها در RTL و LTR.

**معیار پذیرش:**

- تست‌های خودکار و build موفق باشند.
- چک‌لیست مرورگر تکمیل شده باشد.
- هیچ مشکل بحرانی در keyboard/focus، RTL/LTR، ورودی داده یا خطای Console باقی نماند.
- نتیجه تست مرورگر و موارد باقی‌مانده در مستندات ثبت شود.

### P6 — مستندات و تجربه توسعه‌دهنده

**هدف:** توسعه‌دهنده‌ای خارج از تیم BAAB بتواند بدون راهنمایی مستقیم، کتابخانه را نصب و استفاده کند.

کارها:

- [ ] بازنویسی README به‌عنوان نقطه ورود رسمی پروژه.
- [ ] مستندات نصب، پیش‌نیازها و سازگاری نسخه‌های React/MUI/TypeScript.
- [ ] راهنمای شروع سریع با نمونه کامل.
- [ ] مستندات BAABProvider و تنظیمات locale/theme.
- [ ] مستندات هر کامپوننت: هدف، import، props، events، examples، states و accessibility.
- [ ] نمونه‌های فارسی و انگلیسی برای کامپوننت‌های مهم.
- [ ] مستندات ارقام، تاریخ، تقویم، RTL/LTR و فونت.
- [ ] مستندات Theme customization و Design Tokens.
- [ ] راهنمای استفاده از optional entry pointها و optional peer dependencies.
- [ ] راهنمای خطاهای متداول و troubleshooting.
- [ ] راهنمای ارتقا و migration بین نسخه‌ها.
- [ ] نمونه پروژه‌های واقعی در Playground.
- [ ] تفکیک مستندات API پایدار از جزئیات داخلی پیاده‌سازی.

**معیار پذیرش:**

- یک توسعه‌دهنده جدید بتواند با README پروژه را نصب و نمونه را اجرا کند.
- مثال‌های مستندات با API واقعی و نسخه منتشرشده تطابق داشته باشند.
- هیچ مثال شکسته یا import نامعتبر باقی نماند.

### P7 — بسته‌بندی، انتشار و نگهداری نسخه‌ها

**هدف:** آماده‌سازی Core برای انتشار عمومی و قابل اعتماد.

کارها:

- [ ] نهایی‌سازی package name و ساختار خروجی build.
- [ ] تعیین دقیق dependencies، peerDependencies و optionalDependencies.
- [ ] بررسی خروجی ESM و TypeScript declarations.
- [ ] بررسی exports map و مسیرهای import عمومی.
- [ ] بررسی CSS/font assets و دسترسی آن‌ها پس از نصب Package.
- [ ] بررسی مصرف‌کننده در یک پروژه مستقل خارج از monorepo.
- [ ] کنترل اینکه نصب Package به فایل‌های source یا مسیرهای داخلی repository وابسته نباشد.
- [ ] تثبیت lockfile و دستورهای reproducible build.
- [ ] راه‌اندازی GitHub Actions برای lint، typecheck، test و build.
- [ ] راه‌اندازی Renovate یا راهکار مشابه برای بررسی dependency updateها.
- [ ] گروه‌بندی به‌روزرسانی‌ها و بررسی Major به‌صورت دستی.
- [ ] افزودن کنترل مجوز dependencyهای مستقیم و غیرمستقیم به CI.
- [ ] افزودن Changesets یا سازوکار مشخص versioning و changelog.
- [ ] تعریف فرایند release، tag و انتشار Package.
- [ ] تهیه نسخه آزمایشی و تست نصب واقعی پیش از انتشار stable.
- [ ] تعریف سیاست security reporting و رسیدگی به آسیب‌پذیری‌ها.

**معیار پذیرش:**

- Package از خروجی build نصب شود، نه از مسیر source در repository.
- یک پروژه مستقل بتواند Package را نصب، import، build و اجرا کند.
- CI تمام کنترل‌های لازم را اجرا کند.
- نسخه، changelog و release قابل بازتولید باشند.
- انتشار عمومی فقط پس از تأیید مجوزها و کیفیت انجام شود.

### P8 — مجوز، Open Source و آمادگی انتشار عمومی

**هدف:** انتشار Core با وضعیت حقوقی و مجوزی شفاف.

کارها:

- [ ] تصمیم نهایی درباره مجوز Core؛ گزینه‌های مورد بررسی در سند اصلی MIT و Apache 2.0 هستند.
- [ ] بررسی مجوز تمام dependencyهای مستقیم و غیرمستقیم.
- [ ] بررسی مجوز فونت Vazirmatn، آیکون‌ها، تصاویر و سایر Assetها.
- [ ] افزودن LICENSE و Copyright Notice متناسب با تصمیم نهایی.
- [ ] افزودن NOTICE در صورت الزام مجوز انتخابی.
- [ ] تعریف CONTRIBUTING و فرایند مشارکت.
- [ ] تعریف Code of Conduct در صورت نیاز به مشارکت عمومی.
- [ ] تعریف Security Policy و روش گزارش آسیب‌پذیری.
- [ ] تعریف Issue/PR templates.
- [ ] تعریف سیاست نسخه‌های پشتیبانی‌شده و چرخه رفع باگ.
- [ ] بررسی نام و برند BAAB UI و سیاست استفاده از علامت تجاری.
- [ ] بازبینی نهایی سیاست MUI و ممنوعیت بسته‌های Pro/Premium بدون مجوز.
- [ ] بررسی شرایط استفاده و بازتوزیع Core در محصولات تجاری و Templateها.

**معیار پذیرش:**

- مجوز Core انتخاب و در repository ثبت شده باشد.
- تمام dependencyها و Assetهای توزیع‌شده بررسی شده باشند.
- اسناد مشارکت، امنیت و استفاده از برند موجود باشند.
- هیچ وابستگی با مجوز نامشخص یا ناسازگار وارد انتشار نشود.

### P9 — Templateهای تجاری و آمادگی کسب‌وکار (پس از انتشار Core 1.0)

**هدف:** ایجاد مسیر تجاری مستقل، بدون قفل‌کردن قابلیت‌های پایه در نسخه پولی.

کارها:

- [ ] تعریف ساختار repository/package مستقل برای Templateها.
- [ ] تعریف قرارداد سازگاری Template با نسخه BAAB UI Core.
- [ ] طراحی استاندارد ساخت Templateهای React.
- [ ] ساخت اولین Template حرفه‌ای و قابل نمایش به‌عنوان محصول تجاری.
- [ ] پشتیبانی کامل فارسی/انگلیسی و RTL/LTR در Templateها.
- [ ] تهیه Demo قابل مشاهده پیش از خرید.
- [ ] تعریف مجوز و شرایط استفاده/بازتوزیع هر Template به‌صورت جداگانه.
- [ ] تعریف روش تحویل، نصب، راه‌اندازی و به‌روزرسانی Template.
- [ ] تهیه مستندات نصب و سفارشی‌سازی.
- [ ] بررسی سازگاری Template با نسخه‌های پشتیبانی‌شده Core.
- [ ] تعریف فرایند پشتیبانی و رسیدگی به مشکلات مشتری.

**معیار پذیرش:**

- حداقل یک Template مستقل و قابل ارائه وجود داشته باشد.
- Template به Backend یا محصول اختصاصی BAAB IRAN وابسته نباشد، مگر آنکه آن وابستگی صریحاً جزو محصول تعریف شده باشد.
- Demo، مجوز، راهنمای نصب و نسخه سازگار آن مشخص باشد.

### P10 — BAAB Dashboard Shell (پس از تثبیت Core 1.0)

**هدف:** ساخت پوسته مدیریتی مشترک برای محصولات React آینده BAAB، بدون ادغام آن با کتابخانه کامپوننتی و بدون انتقال منطق تجاری محصولات به UI.

- [ ] ایجاد package مستقل (برای مثال `@baab/ui-dashboard`) بر پایه BAAB UI Core؛ Dashboard Shell بخشی از `@baab/ui-core` نشود.
- [ ] ارائه layout مشترک شامل Header، Sidebar، responsive navigation، breadcrumb، profile menu، notifications، global search و content frame.
- [ ] تعریف قرارداد تزریق navigation items، route links، product branding، actions و dashboard widgets از سمت محصول مصرف‌کننده.
- [ ] پشتیبانی از permission-aware navigation با ورودی permission state از محصول؛ Shell خودش مالک authorization یا policy engine نیست.
- [ ] پشتیبانی کامل از fa/RTL/Persian digits/Jalali و en/LTR/Latin digits/Gregorian.
- [ ] ایجاد الگوی فرم‌های مشترک Login، Register، Forgot Password، OTP Verification و Reset Password به‌عنوان UI patterns؛ احراز هویت، ارسال OTP، session و security policy خارج از Shell هستند.
- [ ] ساخت یک demo/reference page در Playground که پوسته را با داده‌های ساختگی و چند منوی محصولی نشان دهد.
- [ ] تست responsive، keyboard navigation، accessibility و consumer integration.
- [ ] انتشار نسخه مستقل پس از عبور Core 1.0 از release gates.

**معیار پذیرش:** دو اپلیکیشن نمونه بتوانند بدون کپی‌کردن Shell، پوسته یکسان را با منوها، مجوزها، برند و widgetهای متفاوت مصرف کنند؛ هیچ منطق تجاری یا احراز هویت backend در Shell قرار نگیرد.

## 5. موارد خارج از محدوده تکمیل Core 1.0

موارد زیر در نقشه راه آینده باقی می‌مانند و نباید انتشار Core را بی‌دلیل متوقف کنند:

- Marketplace عمومی برای فروش و نصب Template و Extensionهای شخص ثالث.
- BAAB UI Pro و بسته‌های پیشرفته تجاری.
- کاتالوگ بزرگ Templateهای تخصصی.
- CMS backend/runtime، دیتابیس محتوا، tenant isolation، مجوزها، چرخه انتشار و منطق تجاری Page Builder؛ فقط primitives و UI authoring در Core هستند.
- حذف کامل MUI از implementation runtime و جایگزینی Adapter با پیاده‌سازی کاملاً اختصاصی؛ این کار از MUI-free public API جداست و نیازمند تصمیم/فاز مستقل است.
- بازنویسی پروژه‌های Vue/Quasar برای مصرف BAAB UI.

معماری باید تا حد معقول امکان توسعه آینده را حفظ کند، اما برای قابلیت‌های خارج از محدوده، پیاده‌سازی زودهنگام انجام نشود.

## 6. ترتیب اجرای پیشنهادی

| ترتیب | فاز | خروجی اصلی |
|---|---|---|
| 1 | P2.5 | ممیزی محصولات و تثبیت ماتریس کامپوننت‌ها |
| 2 | P3 | API مستقل BAAB و تثبیت معماری |
| 3 | P3.5 | تکمیل تمام کامپوننت‌های عمومی و CMS |
| 4 | P4 | یکپارچگی locale، تاریخ، عدد، Theme و RTL/LTR |
| 5 | P5 | تست کامل، مرورگر، MUI boundary و Accessibility |
| 6 | P6 | مستندات توسعه‌دهنده |
| 7 | P7 | Package، CI و Release pipeline |
| 8 | P8 | مجوزها و آمادگی Open Source |
| 9 | P9 | اولین Template تجاری (پس از Core 1.0) |

این ترتیب وابستگی‌ها را رعایت می‌کند؛ ممیزی محصول و API باید پیش از توسعه تخصصی انجام شوند، تمام کامپوننت‌های مصوب باید پیش از quality/release تکمیل شوند و مستندسازی نهایی پس از تثبیت API انجام شود. جزئیات و فهرست کامل در `docs/PRODUCT-COMPONENT-MATRIX.md` است.

## 7. روش اجرای هر فاز

- هر فاز به Taskهای کوچک و قابل بررسی تقسیم شود.
- پیش از تغییر، وضعیت واقعی کد و مستندات مرتبط بررسی شود.
- از بازنویسی بی‌دلیل یا تغییر هم‌زمان چند حوزه مستقل خودداری شود.
- پس از هر تغییر، تست‌های مرتبط، typecheck و build اجرا شوند.
- در صورت شکست تست، کار متوقف و علت رفع شود؛ تست شکسته نباید با تغییر مستندات پنهان شود.
- پس از تست موفق، Commit و Push انجام و SHA و گزارش تغییرات ثبت شود.
- کاربر ابتدا کد Push‌شده را بررسی می‌کند؛ تست مرورگر توسط کاربر پس از تأیید او انجام می‌شود.
- وضعیت مستندات، تست‌ها و فازها پس از هر Task به‌روزرسانی شود.
- هیچ قابلیت برنامه‌ریزی‌شده‌ای به‌عنوان پیاده‌سازی‌شده معرفی نشود.

## 8. مسیر معماری نسخه 2.0

پس از انتشار و تثبیت Core 1.0، پروژه وارد مسیر مستقل 2.0 می‌شود:

- [ ] طراحی و انتخاب primitiveها و راهکارهای مستقل برای جایگزینی اجزای MUI/MUI X.
- [ ] جایگزینی مرحله‌ای پیاده‌سازی داخلی هر گروه کامپوننت، همراه با تست‌های رگرسیون و مقایسه رفتار.
- [ ] حذف کامل `@mui/*` از dependencies، source، lockfile و خروجی build.
- [ ] افزودن تست CI که وجود هر وابستگی یا import از MUI را در کل مخزن و خروجی انتشار ممنوع کند.
- [ ] حفظ API عمومی 1.x تا حد امکان و ارائه migration guide برای موارد اجتناب‌ناپذیر.
- [ ] انتشار 2.0 فقط پس از عبور همه کامپوننت‌ها از تست، مرورگر، دسترس‌پذیری و consumer fixture مستقل.

**قاعده:** کار نسخه 2.0 نباید بهانه‌ای برای عقب انداختن انتشار نسخه 1.0 باشد.

## 9. تعریف پایان پروژه

### Core 1.0 زمانی تکمیل است که:

- [ ] P0 تا P8 و P3.5 تکمیل و معیارهای پذیرش آن‌ها تأیید شده باشند؛ P9 (Template تجاری) پس از Core 1.0 است.
- [ ] API عمومی BAAB پایدار و مستقل از type/prop/eventهای MUI باشد و مصرف‌کننده هیچ MUI package را مستقیماً نصب یا import نکند.
- [ ] MUI boundary tests در CI سبز باشند؛ هیچ MUI reference خارج از private adapter allowlist نباشد.
- [ ] تمام P0/P1های ماتریس و Rich Text Editor، Charts، Kanban و Scheduler برای CMS تکمیل، مستند و در Playground قابل آزمایش باشند.
- [ ] CMS Page Builder primitives موردنیاز در Core موجود باشند، بدون انتقال CMS backend یا business logic به کتابخانه.
- [ ] رفتار فارسی/انگلیسی، RTL/LTR، ارقام و تقویم در تمام اجزای مربوط تأیید شده باشد.
- [ ] کامپوننت‌های منتشرشونده تست واحد و integration مناسب داشته باشند.
- [ ] تست مرورگر و Accessibility انجام و نتیجه ثبت شده باشد.
- [ ] مستندات نصب و API با نسخه واقعی منطبق باشند.
- [ ] نصب و مصرف Package در یک پروژه مستقل تأیید شده باشد.
- [ ] CI، versioning، changelog و release process فعال باشند.
- [ ] Playground در یک URL پایدار آنلاین منتشر شده باشد و هر تغییر تأییدشده قابل مشاهده باشد.
- [ ] مجوز Core و تمام وابستگی‌ها و Assetها روشن و مستند باشد.
- [ ] Release پایدار Core 1.0 منتشر و قابل نصب باشد.

### تکمیل مسیر تجاری اولیه

پس از Core 1.0، فاز P9 با ساخت و آماده‌سازی اولین Template تجاری انجام می‌شود. Marketplace همچنان پروژه‌ای مستقل و آینده‌محور است.

---

*این سند نقشه راه اجرایی BAAB UI است و باید همراه با وضعیت واقعی repository به‌روزرسانی شود. سند راهبردی مرجع همچنان BAAB_IRAN_MASTER_PLAN.md در مخزن مرکزی است؛ این سند جزئیات اجرایی محصول BAAB UI را مشخص می‌کند.*


## BAABUI-003-C — Rich Text Editor foundation

**Implementation status:** source, public export, tests and Playground demo added on `feat/baabui-003-c-rich-text-editor`; CI green (run #173); awaiting owner review.

- BAAB-owned controlled/uncontrolled HTML contract and extension callback API.
- Persian/English labels and locale-driven RTL/LTR.
- Toolbar foundation: inline formatting, headings, lists, blockquote, links, basic table insertion and undo/redo.
- Paste/programmatic HTML allowlist sanitizer and consumer-owned media insertion callback.
- No additional runtime dependency; editor engine remains replaceable behind the public contract.
- CI run #173 passed all repository checks. Server-side content validation/sanitization, browser E2E and accessibility verification remain release requirements.
